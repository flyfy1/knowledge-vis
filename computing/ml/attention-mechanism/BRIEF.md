# Attention mechanism · build brief

- Slug `attention-mechanism`, category `computing`, subtopic `ml`, layout `lesson`.
- First edition: Claude Sonnet (claude-sonnet-5-5) via Mini Claude Code. Rewritten 2026-12-25 with Claude Opus 5.6 (claude-opus-5-6) for newcomers. Checked by the writer's own tests only; no human expert.
- One question carries the page: in “The cat chased the ball until it got tired”, which earlier word does “it” point to?

## The numbers (all invented)

Five words (cat, chased, ball, it, tired; 猫 追 球 它 累), five yes/no facts per word (alive, named thing, event, stand-in, rolls), and three tables that turn a word's facts into query (4 places), key (4) and value (2). A word's list is the sum of the table rows of its facts. d = 4 makes √d = 2, as in how-a-chatbot-writes ch5. The same numbers run through all steps and are the default state of every lab.

| “it” asks | cat | chased | ball | it | |
|---|---|---|---|---|---|
| score | 4 | −2 | 2 | 0 | query (2, 2, −2, 0) |
| ÷ 2 | 2 | −1 | 1 | 0 | |
| e to that power | 7.39 | 0.37 | 2.72 | 1.00 | total 11.48 |
| share | 64.4% | 3.2% | 23.7% | 8.7% | |
| value | (4, 0) | (1, 1) | (0, 4) | (0, 0) | output (2.61, 0.98) |

“Tired” comes after “it”, so a model that reads left to right has not seen it. The page says so: the model bets.

## Steps (anchors step0 to step4 keep their old subjects)

| Anchor | Subject | Lab |
|---|---|---|
| step0 | word as a list, key, query, score (dot product); the same score as arrows | change the four wishes; turn and stretch the query arrow |
| step1 | halve, power of e, divide by the total; why not take the winner | sharpness and shift |
| step2 | value, weighted sum; the three tables | one word move by move, with the arrow chain |
| step3 | attention matrix, causal mask, the formula from the paper, cost | matrix filled row by row, any cell explained |
| step4 | why divide, why by the root, what happens to training | running scores of 8 keys, coin tosses |
| step5 | several heads (was: wrap-up) | two heads side by side |
| step6 | word order and distance penalty (new) | two sentences with the same words |
| step7 | summary, limits, sources (new) | none |

## Taken over from the older editions

- First edition: rotate and stretch the query, sharpness, value arrows laid head to tail, matrix with mask and row, spread against dimension. Its automatic sweep of the query and its entropy readout are left out: the first drew a path without saying what it meant, the second needed a new unit; entropy is linked at the end.
- `variants/claude-code/attention-mechanism`: attention as a soft lookup (now “why not simply take the winner?”), adding a constant to all scores, the reaction w(1 − w), query and key tables as the reason attention is not mutual, blindness to word order. Its random normal numbers became coin tosses, so that the case of 4 places can be counted by hand (16 results).
- Correction: the first edition said that masked cells are set to 0 before softmax. The scores are set to −∞, and the shares come out as 0.

## Neighbours

- how-a-chatbot-writes ch5 has a lab where a click on a word shows its scores and shares. Here the lab goes through the operations one at a time. Same order of operations, same ÷ 2.
- how-hybrid-attention-remembers: the page agrees that stored keys and values grow with the text and that scores grow with its square. Right anchors for its links: queries and keys #step0 (chapter 1 uses that; the footer link in its layout.html still says #step1), weights and softmax #step1 (chapter 2 still says #step2, which is the weighted sum of the values).

## Sources (read 2026-12-25; full texts through ar5iv)

- (The abstract-only papers below were opened again in review, at the passages the page uses, except Bahdanau: abstract only.)
- Vaswani et al. 2017, arXiv 1706.03762: formula, footnote on the variance d_k and the word “suspect”, −∞ mask, h = 8, d_k = 64, d_model = 512, positional encodings added.
- Bahdanau, Cho, Bengio 2014, arXiv 1409.0473: abstract only.
- Clark et al. 2019, arXiv 1906.04341, Table 2: head 5-4, pronouns 64; nearest mention 29.
- Jain and Wallace 2019, arXiv 1902.10186, and Wiegreffe and Pinter 2019, arXiv 1908.04626: abstracts only.
- Press, Smith, Lewis 2021, arXiv 2108.12409: penalty proportional to distance, not multiplied by the scaling, fixed slope per head.
- Su et al. 2021, arXiv 2104.09864: abstract only.

## Tests

- `tests/models.cjs`: the model against a second calculation; every printed number exactly and again from the rounded numbers on the page; anchors.
- `tests/browser.cjs`: zh and en at 1280, 390 and 320 px (320 with reduced motion), every move of every word, all labs, language switch.

Status 2026-12-25 (writer): rewritten, built and tested in a scratch copy; not registered.

## Independent review, 2026-12-25 (Claude Opus 5.6)

- Opening says what problem attention solves (the list of “it” is empty); one word with three jobs (Q, K, V) and the library come before the first table; the tagline no longer lists terms.
- Said why the key has four of the five facts and what the sizes of the wishes mean. The arrows are marked as a part that can be skipped.
- Steps 1 and 2 show the worked table first and the formula after it.
- Step 3: 59% and 27% can be recomputed from the text; BERT has its full name in both languages.
- Step 6: the powers of e behind the shares are given, with one total worked out.
- Step 4: the counts 1, 4, 6, 4, 1 and “one toss adds 1 to the average square” are shown, and a push is worked out on the table before the shortcut w(1 − w).
- `defaultEdition: "original"`: links lead to this page, not to the edition under `variants/`.
- Each formula says where it comes from: definition (dot product, weighted sum, x · W), worked out here (cosine form, √d for coin tosses, w(1 − w)), or taken from Vaswani et al. 2017 or Press et al. 2021 (softmax with √d, the matrix formula, joined heads, distance penalty).
