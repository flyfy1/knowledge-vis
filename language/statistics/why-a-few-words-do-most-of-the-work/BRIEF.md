# BRIEF · language/statistics/why-a-few-words-do-most-of-the-work (C12)

Brief: specs/essay-briefs/TASK-graph-r3.md §4 C12. Writer rules: .agent/graph-r3/WRITER-NEW.md.

## Status 2026-12-02 (writer)

Written from scratch by Claude Code (claude-opus-5-5) in the Markdown site template. The Chinese is complete;
`content.en.md` is a structural stub (`tools/en-stub.cjs`; `page.json` has `"languages": {"en": "stub"}`) with only the
English title and desc, waiting for the Haiku translation. When it lands: delete `tools/en-stub.cjs`, remove the
`languages` field, add en passes to `tests/browser.cjs`.

### What is built

- **Chapters.** Eight: ch1 Zipf · ch2 Heaps · ch3 law of abbreviation / efficient coding · ch4 redundancy and entropy
  rate · ch5 explanations (random typing, Simon, least effort, topic mixtures; Clauset et al. on log–log fits) · ch6
  words to tokens (no concept, linked to `tokens-bpe`) · ch7 frontier · ch8 closing questions (not a concept, rule 1).
- **Corpora.** Two public-domain books, both computed on in the page:
  - `corpus.en.js`: Alice's Adventures in Wonderland (Gutenberg #11), 26,665 words, a–z only, apostrophes joined
    (don't → dont), chapter headings removed; "the end" is kept.
  - `corpus.zh.js`: 鲁迅《呐喊》 (Gutenberg #27166), 59,208 Han characters plus Chinese punctuation; the modern
    editorial notes (注釋 blocks) and kana footnote markers removed; traditional → simplified by Unihan
    `kSimplifiedVariant` character by character (a self-listing character keeps itself; 著 → 着 by hand).
  - `tools/corpus.cjs` regenerates both from raw files kept in `.agent/graph-r3/c12/dl/` (gitignored scratch; fetched
    2026-12-02 from the gutenberg.pglaf.org mirror, since gutenberg.org returned 503; Unihan_Variants.txt from the
    Unihan.zip already cached under integ-elements). The two files add about 340 KB to the page (uncompressed).
- **Labs.** Six: ch1 rank–frequency with a movable least-squares range (en / zh); ch2 vocabulary growth while
  "reading", with new words highlighted, plus i.i.d. Zipf sampling to show β ≈ 1/α; ch3 length vs rank (actual,
  shuffled, shortest-possible); ch4 erase-and-restore with a bigram word/character filler trained on the first 85%;
  ch5 Miller's random typing (letters, space probability, equal or English letter shares); ch6 BPE run in the
  browser on Alice (0–3,000 merges) showing the token rank–frequency curve and segmentations.
- **Diagrams.** Seven inline SVGs: `dg-loglog`, `dg-morse`, `dg-redund`, `dg-monkey`, `dg-bpe`, `dg-rate`, `dg-bits`.
- **Bindings.** 80 prose numbers from `bindings.cjs` (it loads the two corpora itself).
- **Heaps vs 1/α, stated honestly.** For i.i.d. Zipf samples the model gives β ≈ 1/α (0.67 at α = 1.5, 0.51 at α = 2),
  but Alice's mid-range α = 1.13 implies 0.88 and the book gives 0.60 (shuffled: 0.55). ch2 says so and attributes the
  gap to the finite, closed vocabulary (steep tail) and the asymptotic nature of the relation; word order explains
  only 0.60 vs 0.55.
- **Chinese source quality.** The Gutenberg file looks like a reconversion to traditional (頭發, 詩雲 appear), and at
  least six occurrences of 猹 are blanks (ideographic spaces in the raw file, which also stand in for removed
  footnote markers), so a few rare characters are undercounted; ch1's `.take` says so. The 一/二/三 section numerals of
  狂人日记 and 药 are still counted as running text.
- **Checks run 2026-12-02:**
  - `node scripts/build-pages.cjs <dir> --check`: `OK … outputs match the sources` (two expected warnings: draft, en
    stub).
  - `tests/models.cjs`: `85/85 checks passed` (final run after the last content edits) (hand counts on the raw strings, exact power-law recovery of the fits,
    Heaps β ≈ 1/α on Zipf samples, the shuffled-length expectation checked by 200 real shuffles, Miller's one-letter
    and two-letter word counts against ps/m and (1 − ps)/m, BPE first-merge count = words ending in e, `segment()`
    replay = training-time token count, every binding pinned).
  - `tests/browser.cjs` (zh at 1280 and 390, own server on port 19032): `13/13 checks passed`, no console errors.
  - `node tests/google-analytics.cjs`: passed.

### Deviations from the brief (for the reviewer)

- **Shannon's guessing game is not rebuilt here.** B4 (`how-much-a-wire-can-carry#ch1`) already has the playable
  guessing game, live. ch4 links to it and instead offers an erase-and-restore lab, which shows redundancy directly
  and lets English letters be compared with Chinese characters (76% vs 22% restored at a quarter erased).
- **Chinese is counted by character, not by word** (no segmenter without a model); ch1 says so and explains why the
  character curve bends at the tail.
- **ch6 is about what BPE does to the long tail**, not the merge mechanics, which `how-a-chatbot-writes#ch1` teaches.

### Links (all live)

| Chapter | Links to |
|---|---|
| ch1 | exp-log, probability (bayes-updating#step0), regression-correlation, mean-vs-median-long-tail, fat-tails-levy-stable, gutenberg-richter |
| ch2 | hashing, ngram-sparsity |
| ch3 | source-coding-huffman-arithmetic (B4 ch2), phonemes, vowel-formants |
| ch4 | information-entropy, B4 ch1 guessing game, markov-chains, next-token-bigram, B4 ch6 (noisy-channel), compression-is-prediction (B4 ch3), cross-entropy, predictive-compression-entropy |
| ch5 | preferential-attachment-hubs (C11 ch4), survivorship-bias |
| ch6 | tokens-bpe, word-vectors, embeddings |

`hashing` is linked in ch2 only. All brief must-links are present.

### For the registrar

- **New subtopic** `language/statistics`; no `language/statistics/index.html` exists. Region: `language`.
- **Concepts (6):** `zipf-law`, `heaps-law-vocabulary-growth`, `word-length-efficient-coding`,
  `language-redundancy-entropy-rate`, `zipf-explanations`, `language-statistics-frontier` (ch7, with two
  `application` edges from ch3 and ch4 concepts).
- **Edges:** 30 in `REGISTRY.json` → `proposedEdges`. `[R]`-style ones to read before entering:
  `zipf-law>gutenberg-richter:connection` (ch1 names it only as another power law) and
  `vowel-formants>word-length-efficient-coding:connection` (one paragraph on vowel reduction).
- **Aliases:** the brief's owned aliases are all taken (齐夫定律, 词频, 长尾 词频, 希普斯定律, 语言的冗余度, 语言的信息熵,
  Zipf's law, word frequency, Heaps' law, redundancy of language, entropy rate of a language). Not taken: entropy of
  English, 信息熵, 香农熵, n-gram, 哈夫曼编码. On 2026-12-02 every id, title and alias was compared (NFKC, lower case,
  spaces/hyphens/apostrophes ignored) with `site-registry.json` concepts, `atlas/graph/aliases.json`, every quoted
  string in `atlas/data.js` and every other `REGISTRY.json` on disk: no collisions. Script:
  `.agent/graph-r3/c12/js/aliascheck.cjs`. Rerun before registration.

### Sources and what is unverified

Checked online 2026-12-02: Coupé et al. 2019 (PMC full text: 17 languages, 9 families, 170 speakers, 39.15 ± 5.10
bits/s, 4.8 bits/syllable Basque, 8.0 Vietnamese, published 2019-09-04); Petrov et al. NeurIPS 2023 (arXiv abstract:
up to 15×, >4× at character/byte level); Delétang et al. arXiv:2309.10668 (43.4% vs PNG 58.5%, 16.4% vs FLAC 30.3%;
the abstract page names no venue, so the essay cites the preprint); LLMZip arXiv:2306.04050 (0.709 bits/char on a 1 MB
section of text8, LLaMA-7B, via ar5iv); Pimentel et al. EMNLP 2023 (13 languages, frequency predicts better);
Piantadosi, Tily & Gibson PNAS 108(9) 3526–3529 (10 languages, via MIT DSpace record); Brown et al. 1992 CL 18(1)
31–40 (1.75 bits/char, 583M words, Brown Corpus 5.96M chars); Bentz & Ferrer-i-Cancho 2016 (1,262 texts, 986
languages, ~13%); Kanwal et al. 2017 Cognition 165:45–52 (both pressures needed); Takahira,
Tanaka-Ishii & Dębowski 2016 Entropy 18(10):364 (six languages, up to 7.8 GB, ~20% lower, positive).
Kanwal et al.: only the design and result are stated (participant count dropped; the PDF could not be read here).
Piantadosi et al. 2011 is cited by year and volume/issue only (online-first month vs print issue unclear).

From memory, not re-checked this session: Estoup 1916, Condon 1928, Herdan 1960, Heaps 1978, Mandelbrot 1953,
Simon 1955, Miller 1957, Ferrer-i-Cancho & Solé 2003, Aylett & Turk 2004, Clauset et al. 2009 (24 data sets),
Hilberg 1990, Morse code assignment by letter frequency in the 1830s–40s.

Scratch to delete when done: `.agent/graph-r3/c12/dl/GUTINDEX.ALL` (9.5 MB Gutenberg catalogue, only used to find
eBook #27166); keep `alice.txt`, `nahan.txt` and `Unihan_Variants.txt` if `tools/corpus.cjs` should stay rerunnable. ch6's sentence on later tokenizers needing
under one token per Chinese character is general knowledge without a cited source; it is phrased as "常常".

## Status 2026-12-02 (translator)

- `content.en.md` is a full English translation, same keys, anchors, refs, bindings and figures as `content.zh.md`. `page.json` no longer has the `languages` stub field.
- CJK in English: build-pages rejected Chinese examples, so they are pinyin with an English gloss (de, le, shi, dianzi youjian, Beida). The English has no Han characters (checked with a Unicode script scan; `copy.en.js` clean too).
- Figure labels shortened for dg-morse and dg-monkey; `tests/browser.cjs` now runs en as well as zh.
- Checks: `build-pages.cjs` built (80 bound numbers, 24 refs); `--check` OK; `tests/models.cjs` 85/85; `tests/browser.cjs` 26/26 (port 19041); `tests/google-analytics.cjs` passed.
- Not deleted (no rm allowed): `tools/en-stub.cjs`. It would overwrite the translation if run again, so delete it at registration.
- Flag for the reviewer: the zh intro says "七个可以动手的模型" (seven hands-on models), but the page has six `::: lab` blocks (ch1–ch6) and seven diagrams. The English mirrors the zh wording ("seven hands-on models"), so this is unchanged. Decide whether to fix the zh or the count.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code reviewer (claude-opus-5-5). Scope: corpus numbers, the two flags, sources, en vs zh, page weight.

- **Re-derived independently** (Python, own code; `.agent/graph-r3/c12-review/rederive.py`, `restore.py`). Every value matched: N/V and the/and/to; slopes of −1.13 (en, ranks 10–1000), −1.12 (zh), −0.58 (head) and −1.21 (all); Heaps β of 0.60 (en), 0.45 (zh) and 0.55–0.56 shuffled across 4 seeds; i.i.d. Zipf β of 0.66 and 0.51; length stats 4.0/6.1/1.7 with r = −0.36; H1 = 4.05; Miller α = 1.07 and monkey slope −0.83 (seed-dependent; −0.82 on the page); BPE per-word 5.03/2.52/1.33 and 81% whole at 1,000 merges, first merges e+_, t+h, …, th+e_ at #8. Vocab at 1,000 merges was 984 against the page's 990, a tie-breaking difference. Restore at seeds 1–3: en25 0.75–0.77, en50 ≈ 0.64, en75 ≈ 0.44, zh25 0.21–0.24, zh50 0.15–0.17, all consistent with 76/64/43/22/15. The en score is per erased letter with spaces and word length known; the page states both.
- **Heaps explanation holds.** i.i.d. Zipf at α = 1.13 over 10⁶ ranks gives β ≈ 0.82, not 0.88, at this length (the relation is asymptotic). Truncated at V = 2,600 it gives 0.55, the same as the shuffled book. So the "finite vocabulary plus asymptotic" explanation is right.
- **Fixed.**
  - The model count went from seven to six in the zh/en desc, the lead and `REGISTRY.json` desc.
  - The ch6 tokens-per-Chinese-character claim is softened: UTF-8 is 3 bytes per character, so the byte fallback gives 2–3 tokens, and the text no longer claims "under one token".
  - ch5 now says "random typing **with equally likely letters**" predicts that same-length words are equally common. This is a property of the model, not a quote from Piantadosi.
- **Sources checked online:** Zipf 1935/1949, Estoup 1916, Condon 1928 (Science 67), Miller 1957 (AJP 70), Simon 1955 (Biometrika 42), Clauset et al. 2009 (SIAM Rev 51, 24 data sets, MLE + KS + LR), Piantadosi 2014 (PBR 21(5); split-half; "no prior account explains all"), Shannon 1951 (0.6–1.3 bits), Hilberg 1990 (Frequenz 44; the zero-rate reading comes from later authors, and the essay says "推测").
- **Page weight.** The corpora are 342 KB raw and about 135 KB gzip. They are synchronous scripts at the end of `<body>` and the text is prefilled, so they delay the labs, not the first paint. Lazy loading would need app.js changes, so it is not done.
- **Checks:** build `--check` OK; models 85/85; browser 26/26 (port 19044, own server); GA passed.

## Registration (2026-12-09, wave 4)

- Registered with how-a-heat-pump-moves-heat, how-a-blockchain-agrees, how-weather-is-forecast and what-colour-is: 6 concepts, 29 edges (`phonemes>language-statistics-frontier` dropped, ch7 counts syllables, not phonemes; `cross-entropy>language-redundancy-entropy-rate` retyped to connection).
- **Fix at registration:** the two corpus buttons in ch1 (`ui.en`, `ui.zh` in content.en.md) showed raw `<em>…</em>` in English, because button labels are set as text, not HTML. The book titles in those two keys are now plain text. Keep markup out of `ui.*` keys.
- Known, not changed: at 390 px the ch1 log-log plot's top-word labels (and, to, a, she) sit close together.
