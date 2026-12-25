# How JPEG shrinks a photo: writing notes

Round 5, topic 18 (`.agent/kg-1222/round-5/BRIEFS-13-24.md`). Essay, zh and en, `signal/transforms/how-jpeg-shrinks-a-photo/`.

**Question.** How can nine tenths of a photo's data go missing before anyone notices, and why does the loss show when a picture is passed on?

## Chapters, labs, diagrams

1. How big a photo is before compression. dg-raw, dg-pipe.
2. Why 8×8 blocks. dg-grid.
3. A block as 64 patterns. Lab 1 (build a block; keep only the first k patterns).
4. What is thrown away. dg-ruler, dg-table, lab 2 (divide and round).
5. Colour coarser than brightness. dg-layers, lab 3.
6. Zigzag, runs of zeros, codes. Lab 4, dg-bits.
7. Specks around text. dg-ring.
8. Saving again and again. Lab 5, dg-shift.
9. JPEG or PNG. Lab 6, dg-pick.
10. Newer formats, December 2026. dg-guess.
11. One thing to do before sending a photo. dg-keep.

## The coder on the page

`models.js` holds a complete baseline JPEG encoder (real .jpg bytes) and the matching reconstruction. No picture is loaded or uploaded. The three pictures (lake, drawing, text; 128×96) are computed with + − × ÷ and square roots only, so they are the same in every browser.

Simpler than the standard, and said so on the page: baseline only (no progressive, lossless or arithmetic mode); the example tables K.1 to K.6; coarse layers are enlarged by copying, where many decoders smooth. Lab 1 uses strengths in steps of 5. Lab 4 writes the first number itself, not the difference from the block before.

Checked against:

- the double sum of T.81 A.3.3, written out separately; the zigzag walked step by step; Wallace's worked example of 31 bits, bit for bit (`tests/models.cjs`);
- jpeg-js as decoder (68 files, at most 3 of 255 apart) and as encoder (184,320 quantised numbers of grey pictures, all equal), and ffmpeg as decoder (18 files, at most 1 of 255 apart) (`tests/reference.cjs`; needs `jpeg-js` and `ffmpeg`);
- Chromium as decoder (at most 3 of 255 apart when no layer is halved) and as encoder for the thirty saves (`tests/browser.cjs`).

## Decisions

- **The brief said a shift never settles. Measured: one crop costs one step and then settles; only cropping before every save keeps losing.** The text and lab 5 say this. A crop by 16 dots is almost free, because with halved colour the grid repeats every 16 dots.
- **"Same settings are harmless" depends on the program and on the picture.** On the lake, the page's coder settles at once and Chromium 151 creeps from 6.79 to 7.15 and stops (last change at save 11). After thirty saves jpeg-js (5.17 to 11.59) and sips of macOS 27.2.1 (4.82 to 9.99) were still changing dots. For jpeg-js the cause is shown in tests/reference.cjs: with rounding instead of cutting fractions off it settles at the second save. The cause for sips is not known, and the page says so. On the text picture the page's own coder goes from 8.57 to 10.65 and settles after save 11; the cause is the cutting off at 0 and 255 (shown in tests/models.cjs). The numbers are quoted in chapter 8 and kept in `OUTSIDE` in models.js. The Chromium numbers are measured again in tests/browser.cjs, so a later Chromium may move them; the text gives the version and month.
- **Vendor size claims** (AVIF, JPEG XL, JPEG AI) are given as claims, not compared and not measured.
- **Brightness against colour**: Mullen 1985 (abstract) and Williams et al. 1993 (full text, open). Their limits differ (11 to 12 against 20 to 27 pairs per degree for red-green, with the eye's optics bypassed), and the page gives both. No acuity figure for brightness is given.
- **Patents**: two dated sentences with a source each. How the Forgent case ended is left out, for want of an opened source.
- **Left out**: the Lena picture (not needed); who first chose 8×8 (no reason found in T.81 or Wallace, and the text says so); what particular chat apps do (their pages could not be opened; Google Photos is the one sourced case).
- `how-pixels-reach-a-screen#ch7` owns "chroma subsampling" and 4:2:0; `how-much-a-wire-can-carry#ch2` owns Huffman coding and "lossless compression"; `fourier` owns the transform. This page links to them and claims none of those aliases. For that reason the brief's `chroma-subsampling` became `jpeg-coarse-colour`.

## The page's own settings

Lake, drawing and text pictures; quality 75 where nothing else is said; lab 5 starts at 75 and halves colour both ways; "new quality" goes round a fixed list; a crop takes one row and one column; the error is the mean absolute difference over red, green and blue, on the part that survives all thirty crops. PNG sizes: zlib level 9, the smallest of six ways to filter.

## Sources

| Claim | Source (year) | Read |
|---|---|---|
| Steps, example tables K.1 to K.6, tables not compulsory, halved tables nearly indistinguishable, edges repeated, not for two-level images, modes, colour outside its scope; approved September 1992 | ITU-T T.81, https://www.w3.org/Graphics/JPEG/itu-t81.pdf (1992) | passages |
| Colour formulas | JFIF 1.02, https://www.w3.org/Graphics/JPEG/jfif3.pdf (1992) | in full |
| 1.5 to 2 bits per dot; June 1987, twelve to three; January 1988; worked example | Wallace, https://www.ijg.org/files/Wallace.JPEG.pdf (1991) | in full |
| Group formed November 1986, about 15 founders, Yasuda and Worlitzer; PICA, Hudson; royalty-free aim; all JPEG-1 patents expired | Sebestyén, ITU Journal 3(1), https://www.itu.int/dms_pub/itu-s/opb/journal/S-JOURNAL-ICTS.V3I1-2020-13-PDF-E.pdf (2020) | passages |
| 1972 proposal, "too simple", summer 1973, January 1974 | Ahmed, https://www.cse.iitd.ac.in/~pkalra/siv864-2019/assignment/DCT-History.pdf (1991) | in full; Ahmed's own account, attributed |
| 11 to 12 cycles per degree; sensitivity to brightness and colour gratings | Mullen, 10.1113/jphysiol.1985.sp015591 (1985) | abstract (said in text) |
| Red-green 20 to 27 cycles per degree with laser fringes; S-cone gratings typically about 10; colour resolved less finely than brightness | Williams, Sekiguchi and Brainard, 10.1073/pnas.90.21.9770 (1993), https://aria.cvs.rochester.edu/papers/williams-etal_PNAS1993.pdf | passages |
| Chrome 155 stable on 6 October 2026; Edge without JPEG XL | https://chromestatus.com/api/v0/channels?start=155&end=155; https://caniuse.com/jpegxl (data file, December 2026) | passages |
| Text and line art; saving again; cropping by whole blocks; lossless rotation; quality is not a percentage | JPEG FAQ, Tom Lane, https://ftp.lip6.fr/pub/doc/faqs/jpeg-faq/part1 (1999) | in full |
| Quality to table; 50 to 95 recommended; `-optimize` | libjpeg-turbo, https://github.com/libjpeg-turbo/libjpeg-turbo (src/jcparam.c, usage.txt) | passages |
| 19 of 47 claims rejected after a request by the Public Patent Foundation; licence income | TV Technology, https://www.tvtechnology.com/opinions/key-parts-of-jpeg-patent-rejected-by-government (June 2006) | in full |
| PNG: lossless, filters, 1996, patent-free replacement for GIF, third edition June 2025 | https://www.w3.org/TR/png-3/ | passages |
| WebP; VP8 prediction, 4×4, 4:2:0 only | RFC 9649, RFC 6386 | passages |
| AVIF; AV1 transforms 4×4 to 64×64 | https://aomediacodec.github.io/av1-avif/, https://arxiv.org/abs/2008.06091 | passages |
| AVIF "over 50%" | Alliance for Open Media | passage; party claim |
| HEIF, HEVC; iOS 11; conversion on import | https://nokiatech.github.io/heif/technical.html, https://support.apple.com/en-us/116944 | passages; party claims |
| JPEG XL repacking; Chrome 155, 30 to 50%; Firefox 158, 13 October 2026; Safari partial | https://jpeg.org/jpegxl/, https://developer.chrome.com/blog/jpeg-xl-in-chrome, https://www.firefox.com/en-US/firefox/158.0/releasenotes/, caniuse | passages; party claims |
| JPEG AI, first learned standard, 2025, about 30% | https://jpeg.org/jpegai/ | passages; party claim |
| "Storage saver" stores at slightly reduced quality | https://support.google.com/photos/answer/6220791 | passage |

## Graph

New concepts: `block-cosine-transform`, `quantisation-table`, `jpeg-coarse-colour`, `zigzag-run-length`, `generation-loss`, `jpeg-or-png`, `image-coding-frontier`. No id, title or alias is in site-registry.json (checked by script, 2026-12-24). Edges are in REGISTRY.json: from fourier and low-rank-approximation (chapter 3), wavelets (chapter 7), cone-response-trichromacy and dsc-chroma (chapter 5), source-coding-huffman-arithmetic (chapter 6), and between the new concepts (chapters 4, 6, 8, 9, 10).

Pages that should link back: how-everything-becomes-bits (ch9, compression in practice), how-pixels-reach-a-screen (ch7, 4:2:0), how-much-a-wire-can-carry (ch2, codes in use), how-much-is-in-a-table (ch2, fixed patterns), fourier (step 5), what-colour-is (ch1).

**Correction to propose for how-everything-becomes-bits#ch10** (item f7; the live text says that uptake in browsers is still uncertain). Keep the grade "Claimed": the page's legend reserves "Deployed" for things in wide use, and nothing here was tested by us. Replace the text after the grade with:

zh: JPEG XL（ISO/IEC 18181，2022 年）能把旧的 JPEG 无损地转成更小的文件。苹果的 Safari 2023 年起支持一部分；谷歌的 Chrome 2023 年移除了试验性支持，2026 年 10 月 6 日的 155 版又用一个新写的解码器接了回来；火狐从 2026 年 10 月 13 日的 158 版起支持。到 2026 年 12 月，caniuse 网站仍把 Edge 列为不支持；有多少网站在用它，本文没有查。

en: JPEG XL (ISO/IEC 18181, 2022) can losslessly repack an old JPEG into a smaller file. Apple's Safari has supported part of it since 2023. Google's Chrome removed its experimental support in 2023 and brought it back, with a newly written decoder, in version 155 of 6 October 2026. Firefox has supported it since version 158 of 13 October 2026. In December 2026 the site caniuse still listed Edge as not supporting it, and this essay has not checked how many websites use it.

## Status 2026-12-24 (writer)

Written, built and tested in a shallow clone of reg-repo main (03223992d, releases up to 27); not registered (page.json has no "status").

- `build-pages.cjs --check`: OK, outputs match the sources.
- `tests/models.cjs`: 1883/1883 checks passed.
- `tests/reference.cjs` (jpeg-js, ffmpeg): 163/163 reference checks passed.
- `tests/browser.cjs` (zh and en; 1280, 390, 320 px; reduced motion at 390; Chromium 151): 533/533 browser checks passed.
- `tests/canvas-text-overlap.cjs --sweep`: PASS, 653 canvas states.

For the reviewer: lab 2 (divide and round) and lab 5 (save again) first, then chapter 8's statement that one crop costs only one step. Read only as an abstract: Mullen 1985. Firefox and Safari were not tested (only Chromium starts with the installed Playwright).

## Status 2026-12-25 (reviewer)

Verdict: READY to register. Built and tested in a shallow clone of reg-repo main (dc8f78b8).

Checked with separate code: a Python decoder and encoder that share nothing with the page (27 files, at most 1 of 255 apart; all five saving modes the same to two decimals; lab 2 the same in 35 of 35 states; block sizes of chapter 2 the same), and all FF bytes in the scan data followed by 00.

Corrected: chapter 8 (one picture and one program had been taken for all), chapter 5 (one abstract for the limit of colour vision), chapter 10 (dates, Edge, Hudson as the group's chair, the range reported for JPEG AI), the note at the top (three of the six models work on one block and make no file), figure 7's caption, quality 75 named with the sizes, lossless rotation only for whole blocks. Lab 5 worked out its thirty saves while the page loaded; now only when it comes near the screen.

- `build-pages.cjs --check`: OK, outputs match the sources.
- `tests/models.cjs`: 1897/1897 checks passed.
- `tests/reference.cjs`: 169/169 reference checks passed.
- `tests/browser.cjs`: 534/534 browser checks passed; `--sweep`: PASS, 653 canvas states.

Open: Firefox and Safari not tested; sips numbers belong to macOS 27.2.1; the release notes of Chrome 155 could not be opened (404), so its date rests on the Chrome blog, chromestatus and caniuse; not opened by the reviewer: RFC 9649, RFC 6386, the AV1 overview, the AVIF specification, HEIF, PNG third edition.

Verified-By: Claude Code (claude-opus-5-6), independent review of both editions, facts, models and browser tests
