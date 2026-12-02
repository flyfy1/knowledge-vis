# BRIEF · how-much-a-wire-can-carry 一根线到底能传多少信息

- Built-By: Claude Code (claude-opus-5-5), essay batch 2026-11-11 (deep track)
- Verified-By: self-check (node model test, browser test at 1280/390/320 with every live-sentence branch, canvas sweep, screenshots at 1280/390/320, re-read top to bottom); no independent review yet (pending)
- category `tech`, subtopic `networks` (网络与通信 / Networks & Communication; proposed, to match the sibling essay `tech/networks/how-a-web-page-arrives/`), stage `university`
- Format: one long interactive essay (`/tmp/agent-tasks/standard/STANDARD.md`, deep track). No `lesson-shell.js`, no provenance label (the integrator adds it once a commit exists).
- Files: `index.html` (markup + styles), `copy.zh.js` (all visible text, plus the `frontier` data block), `models.js` (pure models, UMD, `window.WireModels`), `corpus.js` (the text corpus), `app.js` (wiring, drawing, i18n, IntersectionObserver gating, time-sliced work), `tests/models.cjs`, `tests/browser.cjs`. `copy.en.js` is loaded if it exists; a 404 is harmless and every key falls back to zh.

## The one question

How many bits per second can a wire (a cable, a fibre, the air between a phone and a mast) carry, is there a limit nobody can pass, and how did we get so close to it? Shannon's answer: there is a limit (the capacity), it can be computed, and below it errors can be made as rare as you like. The essay climbs from "how many bits is a surprise" to the codes and antennas in 5G, Wi-Fi 7 and fibre records.

## Chapters (law · model · standard result implemented)

Part 1 — information
1. **意外有多少比特** `#ch1`. −log₂p and entropy. Models: Shannon's guessing game (reader guesses letters; Shannon 1951 upper/lower bounds from the rank distribution, eqs. 17–18) against a machine guesser (order-4 Witten–Bell model trained on 85 % of the book); n-gram ladder 0–6 with held-out cross-entropy vs in-sample conditional entropy and a training-size slider.
2. **压缩有一个底** `#ch2`. Source coding theorem H ≤ L̄ < H + 1. Models: Huffman on the reader's own text (any Unicode), integer arithmetic coder (Witten–Neal–Cleary 1987) with a round-trip check; biased coin: block Huffman vs arithmetic coding of 2000 seeded flips.
3. **压缩就是预测** `#ch3`. Code length = cross-entropy. Models: adaptive order-k Witten–Bell model driving the arithmetic coder, cold vs pre-trained, on 10,000 letters of English or of seeded random letters (encode + decode every bar); pigeonhole counting bound.

Part 2 — channels
4. **噪声会翻转比特** `#ch4`. BSC: I(X;Y) = H(Y) − H(p), C = 1 − H(p). Seeded 64-bit batches.
5. **带宽和信噪比** `#ch5`. Shannon–Hartley; power-limited limit P/(N₀ ln 2). Friis link budget with the Voyager 2 1996 design control table (DESCANSO vol. 4, table 5-3): Pr/N₀ and (P/N₀)/ln 2 versus distance.
6. **香农定理最惊人的那半句** `#ch6`. Repetition codes (exact binomial tail + 20,000-trial simulation) and Hamming (7,4) against C; Eb/N₀ ≥ (2^η − 1)/η → −1.59 dB, with uncoded square QAM at BER 10⁻⁵ and the page's own codes from ch9.

Part 3 — codes
7. **汉明码** `#ch7`. Parity-check matrix with columns 1…7, syndrome decoding, d = 3, perfect code.
8. **里德–所罗门** `#ch8`. GF(16) with x⁴ + x + 1; RS(15, 9) as an evaluation code; erasures + errors decoded by Berlekamp–Welch (linear system over GF(16)); 2e + s ≤ 6.
9. **逼近极限** `#ch9`. LLRs, Tanner graph, sum-product belief propagation (32-bit demo, step by step, plus a 1024-bit trace); seeded Monte Carlo BER waterfall: uncoded BPSK, K = 7 (171,133) convolutional code with soft Viterbi, rate-1/2 LDPC (n = 256/1024/4096) with BP; BI-AWGN limit 0.187 dB.
10. **极化码** `#ch10`. Arıkan polarisation on the BEC, z → 2z − z², z².

Part 4 — putting bits on waves
11. **调制** `#ch11`. Square M-QAM, simulated and exact SER; adaptive modulation and coding on a Clarke/Jakes Rayleigh channel with the 3GPP TS 38.214 CQI table 4 and outer-loop link adaptation (OLLA) holding BLER at 10 %.
12. **多根天线** `#ch12`. MIMO capacity log₂det(I + SNR/nₜ·HHᴴ), i.i.d. Rayleigh H, eigenvalues by Jacobi on the real 2n embedding, 200 seeded draws.
13. **前沿在哪里** `#ch13`. Gap-to-capacity bars (Chung et al. 2001, Turbo 1993, this page's runs) and the dated frontier list, each item tagged 已确立 / 已演示 / 说法 / 未解决.
14. **读懂一张规格表** `#ch14`. Shannon-bound checker for any (bandwidth, streams, SNR, claimed rate) with three presets.

## Models: tuned rather than sourced

- AMC gap Γ = 2 dB above Shannon per CQI entry (the standard only requires BLER ≤ 10 %); OLLA step +0.5 dB on failure, −0.5·0.1/0.9 dB on success; threshold block-error model (fails iff SNR < requirement); 0.5 ms slots, 3.5 GHz, 24 Jakes sinusoids.
- LDPC construction: k = m, info columns of weight 3 placed at random (seed 2026) avoiding 4-cycles; parity part = one weight-3 column (rows 0, m/2, m−1) + dual diagonal (802.11n / NR-like). No degree optimisation.
- Corpus split 85 % / 15 % at a word boundary; n-gram smoothing Witten–Bell; machine guesser order 4.
- BER plan: stop at 40 frame errors or 10⁶ information bits; points after the first zero-error point are skipped; 1e-4 crossing by log-linear interpolation (a zero-error point counts as 1/bits).
- All seeds are in `models.js` (`SEEDS`, `berPlan`).

## Numbers pinned by tests (tests/models.cjs derives each from models.js and checks the prose says it)

H(default 306 letters) 3.955 / Huffman 4.000; coin p = 0.1: 0.469 / 1.000 / 0.468 (936 bits); best n-gram 2.00 (order 4), 2.67 at 10 % (order 3); adaptive k = 3 2.599 cold / 2.007 warm; C(0.1) = 0.531; 20 MHz at 20 dB 133.16 / 153.02 / 226.90 Mbit/s; Voyager 1996 39.86 dB·Hz, 13.97 kbit/s; 173 AU 1.10 kbit/s; repetition 2.8 %, 1.6×10⁻⁷; QPSK gap 7.83 dB; Hamming 8.7×10⁻⁴; LDPC n = 1024: 1.5×10⁻³ at 2 dB, 9.3×10⁻⁵ at 2.5 dB, 10⁻⁴ at 2.49 dB (2.30 dB from the limit); n = 4096 3.0×10⁻⁴ at 1.75 dB; conv 3.2×10⁻⁴ at 3 dB, 10⁻⁴ at 3.42 dB; uncoded 8.40 dB; polar 37.3 % / 48.1 %; QAM 10.3 / 24.0 / 36.1 / 42.2 dB; AMC 4.25 vs 5.77, 2.61 at 30 km/h; MIMO 21.98 / 5.86, +3.72 / +0.97 per 3 dB; spec bounds 64.6 Gbit/s, 27.1 / 36.1 dB.
Statistical checks (4 standard errors from the trial count): uncoded BER vs Q(√(2Eb/N₀)) at every point; convolutional BER under the union bound (d = 10…18 spectrum 36, 211, 1404, 11633, 77433); LDPC frame error rate from two independent seeds; repetition and QAM simulations vs exact.

## Sources (opened 2026-11-11 unless stated)

| What | Source |
| --- | --- |
| Corpus | Project Gutenberg #11, https://www.gutenberg.org/cache/epub/11/pg11.txt |
| Shannon 1951 bounds | https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf (BSTJ 30:50–64) |
| Voyager link budget | Ludwig & Taylor, DESCANSO vol. 4, https://descanso.jpl.nasa.gov/DPSummary/Descanso4--Voyager_new.pdf (table 5-3) |
| Voyager 1 at one light-day | EarthSky, https://earthsky.org/space/voyager-1-1-light-day-from-earth-november-17-18-2026/ (secondary; NASA page not opened) |
| 5G NR coding, CQI table | 3GPP TS 38.212 V19.4.0 and TS 38.214 V19.5.0 via https://www.etsi.org/deliver/etsi_ts/138200_138299/ (PDFs read) |
| Wi-Fi 7 | arXiv:2309.15951 v3; https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7; HPE Aruba rate tables https://arubanetworking.hpe.com/techdocs/aos/wifi-design-deploy/generations/wifi7/feature-benefit/ ; IEEE 802.11 list https://grouper.ieee.org/groups/802/11/email/stds-802-11-tgbh/msg00847.html |
| 4096-QAM EVM −38 dB | Rohde & Schwarz https://rohde-schwarz.com/fi/_56279-1432384.html ; rfwireless-world (search results; not opened in full) |
| DVB-S2 0.7–1 dB | https://en.wikipedia.org/wiki/DVB-S2 and R&S (secondary; EN 302 307-1 text not opened) |
| Coherent optics | https://gazettabyte.com/tag/wavelogic-6-extreme ; https://fierce-network.com/telecom/ciena-packs-16tbps-wavelogic-6-coherent-optics (Ciena blog returned 403) |
| Fibre records | NICT https://www.nict.go.jp/en/press/2023/11/30-1.html , https://www.nict.go.jp/en/press/2025/05/29-1.html , https://origin-www.nict.go.jp/en/press/2026/06/01-1.html |
| Nonlinear Shannon limit | Essiambre et al. 2010 (ADS https://ui.adsabs.harvard.edu/abs/2010JLwT...28..662E ); Kramer, Yousefi, Kschischang https://arxiv.org/abs/1503.07652 |
| IMT-2030 | https://techblog.comsoc.org/2024/07/06/itu-r-imt-2030-6g-backgrounder-and-envisioned-capabilities/ ; ISPreview (ITU PDF download failed) |
| 6G Release 21 | https://www.ericsson.com/en/blog/2026/6/6g-standardization-key-milestones-and-ran-decisions ; Qualcomm https://www.qualcomm.com/news/onq/2026/06/6g-standardization-release-21-milestones (search result) |
| Wi-Fi 8 | https://techblog.comsoc.org/2026/10/30/intel-and-broadcom-demonstrate-ieee-802-11bn-wi-fi-8-interoperability/ (search result); Samsung Research blog |
| LLM compression | https://arxiv.org/abs/2309.10668 |
| Hutter Prize | http://prize.hutter1.net/ (certificate expired; fetched with curl -k) |
| JPEG AI | https://www.iso.org/standard/88911.html ; https://jpeg.org/items/20230822_press.html |
| SoundStream | https://arxiv.org/abs/2107.03312 |
| DNA Fountain | Science 355:950 (Europe PMC record for PMID 28254941); https://www.sciencedaily.com/releases/2017/03/170302143947.htm |
| Biomemory | https://www.techradar.com/pro/we-intend-to-launch-our-first-end-to-end-commercial-dna-data-storage-solutions-before-the-end-of-2026-biomemory-outlines-its-dna-storage-roadmap-after-catalog-deal (headline seen in search) |
| Chung et al. 2001, Berrou 1993 | EPFL record https://infoscience.epfl.ch/record/95797 ; TU Berlin LNTwww and JPL TDA 42-120 summaries (secondary) |

## Facts that will go stale

Every item in the `frontier` array of `copy.zh.js` (19 items), with the sources above: NR coding (TS 38.212 V19.4.0, 2026-07), CQI table 4 (TS 38.214 V19.5.0, 2026-09), Wi-Fi 7 rates and dates, EVM, DVB-S2, coherent optics, fibre records (22.9 Pb/s 2023; 1.02 Pb/s × 1808 km 2025; 450 Tb/s over deployed SMF 2026), nonlinear limit, IMT-2030, Release 21 timeline, Wi-Fi 8 status, LLM compression, Hutter Prize record (as of 2026-07-24), JPEG AI, SoundStream, DNA Fountain, Biomemory. Also in prose: Voyager 1 reaches one light-day about 2026-11-18 (ch5.p5).

## Checked / not checked

- Checked against primary sources: TS 38.212/38.214 tables, the Voyager DCT, Shannon 1951 (0.6–1.3 bits at N = 100), NICT press releases, arXiv papers (LLM compression, Wi-Fi 7 overview, SoundStream, Kramer et al.), Hutter Prize page.
- Secondary only (labelled as such above): ITU-R M.2160 numbers, DVB-S2 gap, EVM limits, IEEE approval/publication dates, Chung 2001 and Berrou 1993 figures, Qualcomm/Wi-Fi 8/Biomemory items, Voyager light-day date.
- Not used because not verifiable from a primary source: a Chinese 3.2 Pb/s fibre claim; a DVB-S2X 256APSK gap figure; a coherent-optics gap in dB (only Ciena's "couple of dB" quote is given, as a claim).
- Not checked: the essay in English (no copy.en.js yet); performance on a real phone (desktop Chromium: the full BER run takes about 11 s on screen).

## Prerequisites the site lacks

Finite fields / modular arithmetic (ch8 introduces GF(16) in a paragraph); decibels and link budgets; mutual information and KL divergence beyond the entropy page's step 5; SVD (ch12 uses eigenvalues of HHᴴ); Gaussian noise and Q-function; fading channels.

## Round 3 finish (2026-12-02)

Finisher: Claude Code (claude-opus-5-5), following `.agent/graph-r3/FINISHER.md` and TASK-graph-r3.md §3.B4. zh only; the English is a stub.

**Converted to the site template.**
- `scripts/convert-essay.cjs` needs a live page, so it ran through the same scratch wrapper as how-electricity-reaches-you: `.agent/graph-r3/b4-wire/convert-draft.cjs` plus `normalize.cjs`. The wrapper injects the draft into the in-memory registry and redirects every write to scratch. The outputs were then copied into the page dir as new files with `cp -n` (no file was overwritten that way). `index.html`, `copy.zh.js` and `copy.en.js` are build outputs now.
- This page needed two normalizations beyond B5's:
  - The template has no part dividers. Each part banner became one prose block (`.partx`) holding the kicker, title and intro as spans. Part 1 sits at the end of the hero (`hero.part1`). Parts 2–4 sit as a trailing wrap of the chapter before them (`ch3.part2`, `ch6.part3`, `ch10.part4`), so they still render just above the next chapter's number.
  - Copy tables hold strings only. The ch13 `frontier` array became 19 static list items, `ch13.fr.<group><n>`, each holding its tag and date as spans. `app.js` no longer builds the lists (its `facts()` was removed). The `ch13.tag.*` keys are gone; the tag text is inline in each item.
  - **For the translator:** `hero.part1`, `ch3.part2`, `ch6.part3` and `ch10.part4` are the part intros. Translate the tag label inside every `ch13.fr.*` item the same way each time (已确立 / 已演示 / 某方声称 / 未解决). The test checks that each tag has one label.
- Round trip: `index.html` byte-identical and the copy tables equal (on the normalized scratch copy).
- `page.json` has `"languages": {"en": "stub"}` and no `status`. `content.en.md` is the zh text with the English title, desc and hero heading. `app.js` treats English as absent while `data-lang-en="stub"` is set.
- The front-matter desc in `content.zh.md` now equals `REGISTRY.json` desc.zh (the old meta description is gone). The footer's raw link to the site root became plain text, and the footer gained a one-line authorship note.

**Fact check** (a research sub-agent opened the sources, 2026-12-02):
- Corrected: Voyager 1 reached one light-day on **18 Nov 2026** (NASA SVS 15120 and the NASA Voyager blog). The prose is now in the past tense and gives about 25.9 billion km. 173 AU = 1 light-day checks (173.14).
- Corrected: Turbo codes. "0.5 dB" is right only against the binary-input limit. ch9 now says both: about 0.5 dB from the BI-AWGN limit (0.19 dB) and about 0.7 dB from the unconstrained limit (0 dB at rate 1/2). JPL TDA 42-120 confirms 0.7 dB at BER 10⁻⁵.
- Corrected: Wi-Fi 8. The "25% throughput / 95th-percentile latency / packet loss" target could not be found in the ComSoc blog or the TGbn PAR, so it was removed. Added from the blog: Draft 2.0 passed WG letter ballot in Sept 2026, final approval is projected for March 2028, and the Intel–Broadcom demo was in London on 27 Oct 2026.
- Corrected: Ciena WL6e. "Probabilistic constellation shaping" is unverified, so it was removed. Shipping is "October 2024" per Ciena. The Kim Roberts quote is now the wording Gazettabyte printed ("within a couple of dB" → 差一两个分贝), dated about April 2023.
- Corrected: 3GPP Release 21. "Final freeze about March 2029" and "June 2026 Singapore plenary" are not in the Ericsson blog, so they were removed. The four agreed items are confirmed in the blog.
- Now primary: ITU-R M.2160-0. The PDF was opened; "50, 100, 200 Gbit/s ... possible examples" and "1.5 and 3 times" are confirmed. Now primary: ETSI EN 302 307-1 V1.4.1 §1 ("about 0,7 dB to 1 dB from the Shannon limit ... modulation constrained Shannon limit"). IEEE SA page: 802.11be-2024 approved 26 Sept 2024, published 22 July 2025. Hutter Prize: 100,424,672 bytes, Ivanov fx2-cmix-T, 24 July 2026. Biomemory: TechRadar interview, 7 Mar 2026; the item stays 某方声称.
- Tag label 「说法」 is now 「某方声称」 (ruling), in the ch13 key and the items.
- Corrected: Gallager's LDPC thesis is from 1960 (MIT Sc.D.), published in IRE Trans. IT in 1962. ch9 said "1962 年…博士论文" and now says 1960, with the journal year in brackets. This is from my own knowledge; no source was opened for it.
- Softened: ch9's "0.04 dB at 10⁻⁶ with block length 10⁷" is now attributed (据论文摘要的转述). The EPFL record (https://infoscience.epfl.ch/record/95797) gives only the title (0.0045 dB) and the citation; the abstract text was not reachable.
- Source URLs opened this round (2026-12-02):
  - NASA: https://svs.gsfc.nasa.gov/15120 and https://science.nasa.gov/blogs/voyager/2026/11/18/ (light-day post)
  - ITU: https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.2160-0-202311-I!!PDF-E.pdf
  - ETSI EN 302 307-1 V1.4.1 (PDF, via etsi.org/deliver) and https://dvb.org/?p=8117
  - IEEE SA: https://standards.ieee.org/ieee/802.11be/7516/
  - JPL: https://ipnpr.jpl.nasa.gov/progress_report/42-120/120A.PDF (TDA 42-120, turbo)
  - Ericsson: https://www.ericsson.com/en/blog/2026/6/6g-standardization-key-milestones-and-ran-decisions
  - Wi-Fi 8: https://techblog.comsoc.org/2026/10/30/intel-and-broadcom-demonstrate-ieee-802-11bn-wi-fi-8-interoperability/
  - Hutter Prize: http://www.hutter1.net/prize/index.htm
  - Biomemory: the TechRadar URL in the table above
  - Gazettabyte: https://gazettabyte.com/tag/wavelogic-6-extreme
- **Still secondary only:**
  - EVM −38/−35/−32 dB: from an IEEE TGbe reflector post and NI/Keysight snippets, not the standard text. The `when` line says so.
  - Chung et al. 2001 (0.0045 dB; 0.04 dB at 10⁻⁶): abstract seen only through metadata summaries.
  - Ciena shipping date: from a search summary (the Ciena page returned 403).
  - Qualcomm Release 21 page: search result only. The `when` line says so.
  - DNA Fountain and JPEG AI were not rechecked this round.

**Models re-derived independently** (Python, closed forms and my own Monte Carlo; `.agent/graph-r3/b4-wire/rederive.py`):
- log₂27 4.75; C(0.1) 0.531; Shannon–Hartley 133.16 / 153.02 / 226.90 and 2.75 / 2.82 Mbit/s; repetition 2.8% and 1.62×10⁻⁷; QPSK 9.59 dB, bound 1.76, gap 7.83 (×6.06); −1.59 dB.
- Hamming p = 0.01: 8.74×10⁻⁴ per data bit (full enumeration). BI-AWGN rate-½ limit 0.187 dB. Polar at the page's 1% threshold: 37.3% and 48.1%.
- QAM SER 10⁻³: 10.3 / 24.0 / 36.1 / 42.2 dB. min SNR 27.9 / 27.1 / 36.1 dB. Voyager 13.97 and 1.10 kbit/s.
- MIMO: 20,000 draws give 22.15 (4×4) and 5.89 (1×1), ratio 3.76, +3.72 / +0.95 per 3 dB. The page's 21.98 is its own 200-draw seeded mean, about 1–2 standard errors low; the prose says "200 个信道矩阵", so it is left as is.
- No model bug found. The LDPC, convolutional, AMC and n-gram numbers are simulation outputs pinned by the existing statistical tests; I did not re-run them independently.

**Must-links added** (live pages only; the old raw `<a href>` links are now `[[…]]`, 38 refs):
- `entropy#step2/#step5`, `exponents-logarithms`;
- `how-a-chatbot-writes#ch1/#ch2/#ch3`;
- `inside-a-phone#compress/#camera/#radio/#ecc`;
- `how-git-stores-history#ch8`, `how-pixels-reach-a-screen#ch7`;
- `sampling#step3`, `fourier#step5`, `central-limit-theorem#step2/#step3` (Gaussian, variance);
- `what-quantum-computers-do#ch10`;
- `how-memory-talks#ch8`, `how-sas-works#ch8/#ch9`, `how-pcie-works#ch9/#ch10`, `what-a-drive-is-made-of#ch5`, `storage-over-a-network#ch9`, `how-thunderbolt-works#ch5`;
- `a-secret-in-public#mod`, `bayes-updating#step1`, `monte-carlo`, `modulation#step1`, `complex-numbers`, `eigenvectors#step1`.
- Every claim made about another page was checked against its text: DDR5 on-die SEC, T10 PI is a CRC, SAS-4 RS(30,26) in a 150-bit SPL, PCIe 6 three-way interleaved FEC, HDFS RS(10,4), SSD BCH/LDPC, DSC line prediction, PAM3 11 bits per 7 symbols.

**Static diagrams: 0 before, 8 now.** All are inline SVG partials in `figures/dg-*.html` with `::: diagram` blocks. Each uses a 300-unit viewBox with labels of at least 12 units, so they render at 11 px or more at 320.

| Diagram | Chapter | What it shows |
|---|---|---|
| dg-huff | ch2 | Huffman tree for ½, ¼, ⅛, ⅛; codes 0/10/110/111; average 1.75 = H |
| dg-bsc | ch4 | binary symmetric channel; C(0.1) = 0.531 |
| dg-ham | ch7 | (7,4) parity-check matrix, rows 4/2/1 top to bottom (read the same way as the lab's syndrome); a flip at position 5 gives 101 |
| dg-rs | ch8 | RS(15,9) codeword; 2 errors + 2 erasures = 6 = n − k |
| dg-tanner | ch9 | Tanner graph of the Hamming checks; default LDPC 1024 bits / 512 checks |
| dg-polar | ch10 | one polarisation step at ε = 0.5: 0.75 / 0.25 |
| dg-amc | ch11 | CQI → MCS → ACK/NACK loop (schematic) |
| dg-mimo | ch12 | 2×2 channel matrix (schematic) |

- The drawn numbers are pinned in `tests/models.cjs`. These checks read the partials themselves: the dg-ham filled cells must equal H as `M.hamming.syndrome` defines it, and the dg-huff code labels must equal `M.huffman` codes. The polar values come from `M.polarBEC` and the LDPC size from `M.ldpcBuild`.
- Part banners were checked in screenshots at 1280/390 (`part1-*.png`, `part2-*.png`).
- `tests/browser.cjs` now checks each diagram at 1280/390/320: present, labels non-empty, inside the SVG, no overlaps, ≥ 11 px, caption and aria-label.
- Glance screenshots are in `.agent/graph-r3/b4-wire/dg-*.png`.

**Instant scrolling in the browser test (ruling item):** it hides no failure. The simulations are gated by an IntersectionObserver, not by scroll events. A smooth path was also checked: a TOC click on ch9, then a smooth scroll to the BER figure, and the gated BER run started and reached 13–20 of 25 points within 8 s. The script is `.agent/graph-r3/b4-wire/smoke.cjs`, and the page's CSS keeps `scroll-behavior: smooth`.

**Live narration:**
- The narration is unchanged by this round except ch13, whose fact lists are now static.
- All 82 literal `t('…')` keys in `app.js` exist in the copy, and every `.say` key is named in `app.js`.
- The browser test drives every live-sentence branch to its key, and it passed.
- I read the ch9 belief-propagation and ch13 sentence selectors against their strings, and they match. I did not reread the other chapters' selectors line by line.

**Checks (2026-12-02):**
- `node scripts/build-pages.cjs tech/networks/how-much-a-wire-can-carry`: built, 622 keys/lang, 14 chapters, 38 refs. The only warnings are the expected draft and en-stub ones. `--check`: OK.
- `tests/models.cjs`: 436/436 (the test has no env options). It now pins the diagrams, the ch13 item format and the new Turbo wording.
- `tests/browser.cjs`: all checks passed, zh at 1280/390/320, run through the self-stopping server on port 18974 (`smoke.cjs FULL=1`).
- Smoke: 0 console errors.
- `node tests/google-analytics.cjs`: passed.
- `page.json` and `REGISTRY.json` are valid JSON.

**Final concepts (11; REGISTRY.json):**

| Concept | Anchor |
|---|---|
| `source-coding-huffman-arithmetic` | #ch2 |
| `compression-is-prediction` | #ch3 |
| `binary-symmetric-channel-capacity` | #ch4 |
| `shannon-hartley` | #ch5 |
| `noisy-channel-coding-theorem` | #ch6 |
| `reed-solomon` | #ch8 |
| `ldpc-belief-propagation` | #ch9 |
| `polar-codes` | #ch10 |
| `qam-adaptive-modulation` | #ch11 |
| `mimo-capacity` | #ch12 |
| `capacity-frontier` | #ch13 |

- Removed: `information-surprisal` (#ch1), `hamming-code` (#ch7, the id clash), and `reading-a-spec-sheet` (#ch14, rule 1).
- **For the registrar: attach two chapters as lessons, adding no nodes.** REGISTRY.json cannot express this, so it is a hand edit of the atlas lesson fragments.
  - #ch1 → `information-entropy` (live on `entropy#step2`), as its deep lesson. Its colliding aliases stay with the live holders. Non-colliding aliases you may add to the live node: 英文的熵, 猜字游戏, 一个字母多少比特 / surprisal, entropy of english, shannon guessing game, bits per letter. (C-tier's language page is told not to take "entropy of English".)
  - #ch7 → `hamming-code` (live on `inside-a-phone#ecc`), as its deep lesson. Optional aliases: 校验子 / syndrome decoding, parity check. Do not add ECC memory; `how-memory-talks` holds ECC 内存.
- **Alias moves the registrar must make in the live holders** (ruled; the collision check shows exactly these 9):
  - 哈夫曼编码 / huffman coding leave `information-entropy`;
  - 信道容量 / channel capacity, 香农公式 and 信噪比 / signal to noise ratio leave `path-loss-shannon-capacity`;
  - 重复码 / repetition code leaves `quantum-error-correction`.
- Dropped from this page:
  - 带宽和网速 and "bandwidth and data rate" (the phone chapter keeps them);
  - 链路预算 / link budget (B1's `friis-link-budget`);
  - 有限域 / finite field (`modular-arithmetic-finite-fields`);
  - 纠删码 / erasure code (left to `replication-vs-erasure-coding`, as a precaution);
  - "energy per bit" (live on `die-to-die-links`).
- The check is `.agent/graph-r3/b4-wire/collide.cjs`. It covers site-registry concepts, atlas aliases, fragments and every REGISTRY.json. It finds 0 other collisions and checks that all relatedPages are live.

**Edges for the registrar** (as ruled; `+` = this page's new concepts):

```
information-entropy>+source-coding-huffman-arithmetic:foundation
+source-coding-huffman-arithmetic>+compression-is-prediction:foundation
+compression-is-prediction>predictive-compression-entropy:connection
next-token-bigram>+compression-is-prediction:connection
information-entropy>+binary-symmetric-channel-capacity:foundation
+binary-symmetric-channel-capacity>+shannon-hartley:foundation
spectrum>+shannon-hartley:foundation
path-loss-shannon-capacity>+shannon-hartley:foundation
+binary-symmetric-channel-capacity>+noisy-channel-coding-theorem:foundation
+noisy-channel-coding-theorem>hamming-code:connection
hamming-code>+reed-solomon:foundation
modular-arithmetic-finite-fields>+reed-solomon:foundation
+reed-solomon>replication-vs-erasure-coding:foundation
bayes>+ldpc-belief-propagation:foundation
+noisy-channel-coding-theorem>+ldpc-belief-propagation:foundation
+ldpc-belief-propagation>+polar-codes:connection
modulation>+qam-adaptive-modulation:foundation
+shannon-hartley>+qam-adaptive-modulation:foundation
+qam-adaptive-modulation>pcie-pam4:connection
+shannon-hartley>+mimo-capacity:foundation
+shannon-hartley>+capacity-frontier:application
```

**Plain-text mentions to turn into links at registration:**
- In this page:
  - What Travels Through Empty Space (B1, finished, not registered): ch5 (the paragraph before the Voyager lab, the link-budget derivation; target its #ch9) and the ch14 link list.
  - How a Web Page Arrives (B3): the ch14 link list.
- In other pages, once this one is live: `how-a-nic-moves-packets` (the ch-end link list, 《一根线到底能传多少信息》) and `what-travels-through-empty-space` (its link list says the link will be added).
- `eigen` (ch12) points at `eigenvectors#step1`. Swap it for C2's page when that is live.

**Files to delete (reviewer):** none in the page dir. The scratch file `.agent/graph-r3/b4-wire/normalize.cjs.part` is empty and was created by mistake.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5). Scope: models of ch1–ch12 re-derived independently, 7 sources spot-checked, the en content compared with the zh, the browser test updated for the real English and run.

- **Models.** My own Python (`.agent/graph-r3/b4-review/rederive.py`, closed forms plus enumeration) reproduces every value I checked: log₂27 4.755; Huffman 1.75 = H; H(0.1) 0.469 and C 0.531; Shannon–Hartley 133.16 / 153.02 / 226.90 and 2.75 / 2.82; repetition 2.8% and 1.62×10⁻⁷; η = 2 bound 1.76 dB, QPSK 9.59 dB, gap 7.83 dB (×6.06), −1.59 dB; Hamming at p = 0.01 8.74×10⁻⁴; BI-AWGN rate-½ 0.187 dB, so turbo at 0.7 dB is 0.51 dB and 0.7 dB from the two limits; GF(16) 7 × 9 = A; RS 2e + s ≤ 6; polar BEC(0.5) 37.3% / 48.1%; QAM SER 10⁻³ 10.3 / 24.0 / 36.1 / 42.2 dB; CQI top 27.9 dB; EVM −38 dB is ×6310; Voyager 13.97 and 1.10 kbit/s; one light-day 25.90 billion km and 173.14 AU; MIMO 4×4 22.12 at 20,000 draws (page 21.98 at 200 draws), 1×1 5.88 exact (page 5.86), +3 dB 3.75 / 0.97. No model errors.
- **Sources** (opened by a research sub-agent): Voyager date and km confirmed on NASA's light-day page. The NASA blog URL listed above for 18 Nov is a post about a data-issue pause, so the date is NASA's computed crossing. Ciena 1.6 Tb/s, 200 GBd and "within a couple of dB" confirmed on Gazettabyte; the October 2024 shipping date is still snippet-only. Wi-Fi 8 confirmed, but the March 2028 date is *working-group* approval. Ericsson Release 21 confirmed. Gallager's 1960 thesis confirmed (MIT DSpace, snippet). Chung et al.: 0.0045 dB and 0.04 dB at 10⁻⁶ / 10⁷ seen in a mirror summary. Berrou 1993 original was not opened.
- **Fixed:**
  - zh and en: Wi-Fi 8 "最终批准" is now 工作组的最终批准 / "final working-group approval projected for".
  - en: two back-translated quotes are now restored to the sources' words: Roberts' "within a couple of dB" and Ericsson's "will be largely reused".
  - en: the hero note's "as of November 2026" is now attached to the facts.
- **Translation:** the numbers agree line by line (a script compares the numerals in each line). 13.4 万 → 134,000 is correct: the corpus has 134,346 symbols, spaces included. 259 亿 → 25.9 billion is correct.
- **Browser test:** the stub block is replaced. It now checks the English title, `<html lang="en">`, that no visible text is Chinese (a probe counted 0 of 1159 nodes in en and 679 of 1151 in zh), no raw keys, the switch back to zh, and an English load at 390. The copy.en.js 404 exemption was removed. Run via `.agent/graph-r3/b4-review/run-browser.cjs` (port 19002, self-stopping): `browser: all checks passed`.
- **Checks:** build and `--check` OK (622 keys/lang); `tests/models.cjs` 436/436; GA passed; page.json valid.
- **Left for later:** app.js line 8 still has the harmless stub guard.
