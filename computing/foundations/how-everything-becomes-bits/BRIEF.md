# BRIEF · how-everything-becomes-bits (F1)

Brief: `specs/computing-first-principles-series.md` §3.1 (F1), house style child-development §1 with the §4 differences of
the computing spec. Writer: Claude Code (claude-opus-5-5), 2026-12-10. Owner's rule for this round (2026-12-10): output
first, no deep research; written from the model's own knowledge, uncertain items softened or left out. **No source was
opened on the web for this draft.** The reviewer checks every row below.

## Registration notes (for the registrar)

- **New subtopic `foundations` must be added before registration**: one row in the `computing` list of
  `KNOWLEDGE_SUBTOPICS` in `pages.config.js` (计算的基本原理 / Computing from First Principles, spec §2) and
  `computing/foundations/index.html` (copy another subtopic's stub; `build-site-nav.cjs` writes it). The draft builds
  today from REGISTRY.json (`category computing`, `subtopic foundations`, `stage senior`); `page.json` has no `status`.
- page.json at registration: add `category`, `subtopic`, `stage: "senior"`, `status: "live"`, `path`, `tags`
  (REGISTRY.json has the tags: 编码 / Encoding, 计算的基本原理 / Computing from First Principles, 长文 / Long-form Essay).
- **Convert at registration** (plain text now, `[[...]]` once live): "晶体管是怎么变成逻辑门的 / *How a Transistor
  Becomes a Logic Gate*" (F2, `how-a-transistor-becomes-a-gate`) in the `.note` paragraph and in ch11 `p-next`; ch9
  last paragraph "下一篇讲晶体管的文章 / the next essay in this series, on transistors" (same F2). ch8 "本系列后面几层 /
  later rungs of this series" can link F5 (`build-a-tiny-computer`) when it is live.
- After wave 1, STC (`switches-that-compute`) ch3 can get its "读得更深" link to this page's ch2 (spec §2).
- The kicker says 第 1 层 / 共 8 层 (spec §2).

## Concepts (6 + frontier), checked 2026-12-10 against `atlas/data.js`, `atlas/graph/aliases.json`, `site-registry.json`

| id | anchor | note |
|---|---|---|
| bits-name-things | #ch1 | id free; aliases avoid 比特 / bit (held by `information-entropy`) |
| hexadecimal-notation | #ch2 | aliases include 字节 / byte (free; "比特 字节" is a different alias elsewhere) |
| character-encoding-mojibake | #ch4 | ASCII, GBK, 乱码, 锟斤拷 … all free |
| unicode-utf8 | #ch5 | |
| bitmap-pixels-channels | #ch6 | covers ch7 sound too (spec: "shares the concept of ch6"); avoids 像素 / pixel / RGB (`metamerism-rgb-subpixels`), 奈奎斯特 (`sampling`), quantization (`quantization`) |
| bits-need-interpretation | #ch8 | |
| encoding-frontier-2026 | #ch10 | frontier |

ch11 (usable) is not registered. No `audio-sampling-bit-depth` concept (budget).

Collision pass (final REGISTRY.json, 127 ids/titles/aliases, squashed as search does: NFKC, lower case, spaces,
hyphens, middle dots, apostrophes removed) against every quoted string in `atlas/data.js`, `atlas/graph/aliases.json`
and all `site-registry.json` concept ids, titles and aliases: one hit, "HDR10" (held by `hdr-pq`), removed. None left.

**Proposed atlas edges** (from>to:type, chapter):
`information-entropy>bits-name-things:related` (ch1) · `binary-numbers>hexadecimal-notation:prerequisite` (ch2) ·
`hexadecimal-notation>character-encoding-mojibake:prerequisite` (ch4) · `character-encoding-mojibake>unicode-utf8:prerequisite` (ch5) ·
`twos-complement-overflow>bits-need-interpretation:related` (ch3, ch8) · `ieee754-bit-layout>bits-need-interpretation:related` (ch8) ·
`metamerism-rgb-subpixels>bitmap-pixels-channels:related` (ch6) · `sampling>bitmap-pixels-channels:related` (ch7) ·
`bitmap-pixels-channels>source-coding-huffman-arithmetic:related` (ch9) · `bits-need-interpretation>hamming-code:related` (ch9).

## Links used (all live)

`entropy`, `switches-that-compute` (#ch3, #ch4, #ch5, #ch9, #ch10), `how-a-cpu-does-math` (#ch1), `sampling`,
`how-much-a-wire-can-carry` (#ch2 Huffman/arithmetic, #ch3 compression is prediction, #ch8 Reed–Solomon),
`how-pixels-reach-a-screen`; English link texts use the registry's English titles; concepts `information-entropy`,
`metamerism-rgb-subpixels`, `sampling`, `hamming-code` (non-chapter anchors are reached through `[[concept:…]]`).
Recaps of owned concepts (binary counting, two's complement, IEEE 754, entropy, sampling, Huffman, Hamming) are
three sentences or fewer.

## English and CJK

The English build rejects raw CJK in any copy string, but the essay is about Chinese text. In `content.en.md` the
specimens are written as numeric character references (`&#x4F60;&#x597D;` …) inside prose paragraphs (rendered via
`data-i18n-html`); bindings carry no CJK (tested). Literal specimens live only in two partials (`dg-kjk.html`: 乱码 and
the derived 锟斤拷锟斤拷; `ch5-model.html`: the default input text) and in lab output; `tests/models.cjs` limits partial CJK
to those characters, and `tests/browser.cjs` checks the English page for CJK outside the two inspectors and the 锟斤拷
diagram, allowing only the referenced specimen characters.

## Models (what is computed, what is assumed)

- ch1 halving search (exact). ch2 integer mod 2ᵂ, read unsigned and two's complement (exact; cross-checked with
  Node Buffer int8/int16).
- ch5 UTF-8 hand-written from RFC 3629, tested against `TextEncoder` for all 1,112,064 scalar values; GBK,
  Windows-1252 and UTF-16 decoding via the WHATWG `TextDecoder`; GBK / 1252 *encoding* by inverting the decoder.
  Note: the WHATWG `gbk` decoder is effectively GB18030's two-byte part (it decodes 0x80 as €, and some user-defined
  ranges to PUA), so the inverted table has 23,9xx entries, more than GBK 1.0's 21,886; the essay states only 21,886.
- All mojibake strings in the prose are derived (tests): 浣犲ソ, ä½ å¥½ (with U+00A0), 锟斤拷 from U+FFFD×2, the 乱码 chain
  (4 replacement characters, 12 bytes, 锟斤拷锟斤拷), 烫 / 屯 from CC CC / CD CD, 谢谢 → лл, 的文件 → 鐨勬枃浠….
- ch6 requantisation of a procedural 16×16 picture (counts of distinct colours are model outputs, not facts about
  real photos). ch7 mid-rise uniform quantiser; SNR measured over 200,000 samples of a full-scale sine, compared with
  6.02n + 1.76 dB. ch8 PNG (stored deflate, CRC32, Adler-32), BMP (24-bit, bottom-up, BGR, padded rows), WAV (16-bit
  mono PCM) generated byte by byte; tests verify the PNG with Node's `zlib.crc32` and `zlib.inflateSync`.

## Claims table (writer: from memory, not opened; reviewer to check every row)

| # | Claim as stated | Source to open | Writer | Reviewer |
|---|---|---|---|---|
| 1 | "bit" coined by John Tukey; Shannon's 1948 paper used it with credit | Shannon 1948, BSTJ 27, §1 | memory, confident | |
| 2 | IBM System/360 (1964) fixed the 8-bit byte, which became de facto standard | IBM S/360 history; Buchholz | memory, confident | |
| 3 | 1 TB drive shows 931.3 GB in Windows (binary prefixes) | arithmetic; IEC 80000-13 for KiB etc. | computed | |
| 4 | Octal chmod 755; 12/36-bit word machines favoured octal | POSIX chmod; PDP-8 / PDP-10 | memory, confident | |
| 5 | IPv4 is 32-bit, ~4.3 billion addresses | RFC 791 | confident | |
| 6 | Sign-magnitude has ±0 and needs sign logic; two's complement universal today | any textbook | confident | |
| 7 | Year 2038: signed 32-bit seconds overflow on 2038-01-19 | computed in test | computed | |
| 8 | ASCII: ASA X3.4-1963, revised 1967 (lower case added); 7 bits, 33 control characters | ANSI X3.4 history | memory, fairly confident (the 1963 version lacked lower case) | |
| 9 | Digits 0x30–0x39; A 0x41, a 0x61 differ by 32 | ASCII table | tested | |
| 10 | Latin-1 = ISO 8859-1; Windows-1252; 0xE9 é in 1252, й in 1251 | WHATWG tables | tested | |
| 11 | GB2312-1980: 6,763 hanzi + 682 symbols; both bytes ≥ 0xA1 | GB 2312-1980 | memory, confident | |
| 12 | GBK 1995, 21,886 characters incl. traditional | GBK 1.0 spec | memory, fairly confident | |
| 13 | Big5 1984, "about 13,000" traditional characters | Big5 history | memory; kept vague on purpose | |
| 14 | Shift_JIS (Japan), EUC-KR (Korea) | — | confident | |
| 15 | MSVC debug fill: stack 0xCC, heap 0xCD | MSVC /RTC and debug CRT docs | memory, confident (heap fill 0xCD for new allocations) | |
| 16 | CR/LF history; Windows CRLF, Unix LF, classic Mac CR | — | confident | |
| 17 | Unicode: Xerox/Apple engineers late 1980s; 1.0 in 1991; 2.0 in 1996 widened to U+10FFFF via surrogates | unicode.org history | memory, confident | |
| 18 | UTF-8 designed by Thompson and Pike, 1992; RFC 3629 (2003) limits to U+10FFFF, 4 bytes | RFC 3629; Pike's account | confident | |
| 19 | Windows, Java, JavaScript use UTF-16 internally | — | confident | |
| 20 | CJK Unified Ideographs block from U+4E00 (~21k chars); largest extensions above U+20000 | Unicode charts | memory, confident | |
| 21 | Han unification; glyph differences are a font matter | Unicode ch. 18 | confident | |
| 22 | BOM EF BB BF; useful for UTF-16, unnecessary for UTF-8 | Unicode FAQ | confident | |
| 23 | Three cone types; 8 bits/channel ≈ near the eye's step limit at ordinary brightness (hedged "大致") | — | hedged | |
| 24 | 12 MP ≈ 4000 × 3000 (phones commonly 4032 × 3024) | — | written as "大约" | |
| 25 | Bayer sensor: one colour per photosite, others interpolated | — | confident | |
| 26 | Hearing ~20 Hz–20 kHz; sampling theorem (rate > 2× highest frequency) | — | confident | |
| 27 | 44.1 kHz "usually traced to" video-recorder-based PCM adaptors | Sony PCM-1600 history | hedged as "通常的说法" | |
| 28 | CD: 44.1 kHz, 16-bit, stereo (Red Book, IEC 60908) | IEC 60908 | confident | |
| 29 | Telephone: 8 kHz × 8 bit companded = 64 kbit/s (G.711) | ITU-T G.711 | confident | |
| 30 | Lossy music streams "one or two hundred kbit/s" | — | hedged | |
| 31 | 16-bit ≈ quiet bedroom to a drill (~100 dB span) | — | loose comparison | |
| 32 | PNG signature bytes and their purpose (high bit, CRLF/LF, 0x1A DOS EOF) | PNG spec §5.2 / RFC 2083 | confident | |
| 33 | JPEG FF D8 FF; PDF %PDF; ZIP PK (Phil Katz); docx/apk are ZIP; ELF 7F 45 4C 46; Windows MZ | format specs | confident | |
| 34 | Most phone/PC chips little-endian; network byte order big-endian | — | confident | |
| 35 | BMP bottom-up, BGR, 4-byte row padding, little-endian | MS BITMAPINFOHEADER docs | tested by own parser only | |
| 36 | Phone photos "often about a tenth" of uncompressed | — | hedged, stated as rough order | |
| 37 | Reed–Solomon in CDs and QR codes | — | confident | |
| 38 | Flash cells store 3–4 bits (TLC/QLC) | — | confident | |
| 39 | Unicode ships roughly every September; 17.0 (Sept 2025) "close to 160,000" characters | unicode.org/versions | memory: 17.0 total 159,801 (not stated as exact) | |
| 40 | GB 18030-2022 mandatory from 2023-08-01; 1/2/4-byte, maps onto all of Unicode | SAMR / standard text | memory, confident | |
| 41 | W3Techs: >98% of sites UTF-8 around 2025 | w3techs.com | memory; graded 某方声称 | |
| 42 | PEP 686: UTF-8 mode default from Python 3.15; 3.15 scheduled Oct 2026 (not checked whether shipped) | PEP 686, PEP 790 | memory; graded 某方声称 | |
| 43 | HDR10 10-bit, PQ = SMPTE ST 2084; 12-bit (e.g. Dolby Vision) | SMPTE ST 2084 | confident | |
| 44 | AVIF from AOMedia 2019, supported by all major browsers | caniuse | memory, fairly confident | |
| 45 | JPEG XL ISO/IEC 18181 (2022); lossless JPEG recompression; Safari, part of it, since 2023; Chrome removed 2023, back in 155 (6 October 2026); Firefox 158 (13 October 2026); Edge not listed as supporting it in December 2026 | see the source table in signal/transforms/how-jpeg-shrinks-a-photo/BRIEF.md | corrected 2026-12-25; still graded 某方声称 | |
| 46 | Apple Music lossless since 2021 up to 24-bit/192 kHz; Spotify lossless 2025 (per its announcement) | Apple / Spotify newsrooms | memory; graded 某方声称 | |

## Changes from the brief

- The "read these bytes as text / numbers / pixels" switch moved from the pixel lab to the ch8 file inspector (it
  belongs with magic numbers); the pixel lab instead shows the bits actually stored at the chosen depth.
- Six labs instead of three (guess the number, number encoder with two's complement, bit inspector with mojibake
  replay, pixel grid, sampling and quantising a sound, file inspector); ch3 and ch4 reuse the ch2 and ch5 labs by name.
- The frontier grades are 已确立 / 已部署 / 某方声称 (Established / Deployed / Claimed), grouped by text and media.
- The worked 锟斤拷 chain uses the word 乱码 (four replacement characters, a clean 锟斤拷锟斤拷); 你好 gives an odd
  number of replacements and a dangling byte.

## Status 2026-12-10 (writer)

Written: content.zh.md (27,369 characters, 14,103 of them CJK; 11 chapters), content.en.md (about 11,600 words), 6 labs, 10 generated SVG diagrams
(`tools/diagrams.cjs`), models.js, app.js, page.css, bindings.cjs (60 bound numbers), tests/models.cjs,
tests/browser.cjs (port 18917, Chrome channel, third-party requests blocked). Checks run: `build-pages <dir>`,
`--check`, `tests/models.cjs`, `tests/browser.cjs`, `tests/google-analytics.cjs`. Not done: web verification of the
claims table (owner's rule for this round), independent review.

## Status 2026-12-10 (reviewer, Fable)

Read cold in both languages and checked against the reviewer's own knowledge; no source opened on the web (owner's
rule). Claims table rows 1–46: all agree with the reviewer's recall except the items changed below. Confirmed from
memory in particular: GBK 21,886 (21,003 hanzi + 883 symbols), Big5 13,053 hanzi ("一万三千多" stands), Unicode 17.0
159,801 ("close to 160,000" stands), EF BF BD pairing to 锟斤拷, 0xCC / 0xCD to 烫 / 屯, 6.02n + 1.76 dB, 2038-01-19,
PNG / BMP / WAV details, GB 18030-2022 date, PEP 686 / 3.15, Apple Music 2021, Spotify lossless 2025.

Changes (content.zh.md and content.en.md, same in both unless marked):

- Hero: the song feeds "几十万 / hundreds of thousands" of numbers a second was wrong (44,100 × 2 = 88,200); now
  "将近十万 / close to a hundred thousand".
- ch3: byte 0xFF was called an ASCII character (ASCII is 7-bit); the clause is gone, Latin-1 "ÿ" kept. The 2038
  sentence now says the seconds are counted from 1 January 1970.
- ch4: "每一套都兼容 ASCII" to "基本兼容 / largely compatible" (Shift_JIS 0x5C, trail bytes in the ASCII range); "两道弯 /
  two wrong turns" to "三步 / three steps" (three steps follow); лл is "two Russian letters", not a syllable; EN
  "chapter 11 has a table" to "a list".
- ch6: "most colours" softened to most everyday colours (RGB gamut); the compression gap was "几十倍 / tens" for photo
  and video together, now about ten for the photo and thousands for the video (12 Gbit/s against a few Mbit/s).
- ch7: 16-bit span compared with "quiet bedroom to a drill" (about 70 dB) changed to "barely audible to a drill";
  1.5 Gbit/s "dozens of times faster than home broadband" softened to "more than most home connections can carry";
  the registry-jargon sentence ("登记为同一个概念 / registers them as a single concept") reworded for readers.
- ch8: "PNG" is bytes 2 to 4 of the signature, not "the middle three"; the lone 0A is the last byte and 1A sits
  between the two line endings.
- ch9 (EN only): "the rungs below" to "the next rung" (this essay is the bottom rung; matches the Chinese).
- ch10: Unicode releases add "a few hundred to a few thousand" characters; JPEG XL (still graded Claimed) now says
  the Chrome team was reported in late 2025 to be willing to bring it back with a new decoder (reviewer's memory, not
  opened); Spotify lossless is up to 24-bit / 44.1 kHz (memory).

No number bound from models.js changed; no test changed. Left for a later pass: web verification of the frontier
rows (39, 41, 42, 45, 46), in particular whether Unicode 18.0 and Python 3.15 shipped in autumn 2026 (the essay says
it has not checked), and Chrome's current JPEG XL status.

## Status 2026-12-10 (reviewer, Opus)

Second independent read of both editions after the Fable pass; own knowledge only, nothing opened on the web. Every
claim in the task list (bits and byte history, hex/octal, two's complement and 2038, fixed point and the 0.1 link,
ASCII 33 control characters, Latin-1 / Windows-1251 0xE9, GB2312 6,763 + 682, GBK 21,886, Big5 13,053, Unicode
1,114,112 and 17.0 at about 160,000, the UTF-8 table and the 你 worked example, 浣犲ソ / ä½ å¥½, 锟斤拷 from EF BF BD,
烫 / 屯, 谢谢 to лл, UTF-16 surrogates, the 44.1 kHz / Nyquist / 6.02n + 1.76 dB text, PNG / JPEG / ZIP / ELF / MZ
signatures and the PNG signature design, BMP layout, parity / Hamming / Reed–Solomon, and the frontier rows) agrees with
the reviewer's recall. The Fable edits were kept. English matches the Chinese section by section.

Changes:

- ch5 (both): "later versions of GB 18030 require these extension blocks / 要求覆盖这些扩展区" overstated it (GB 18030-2022
  puts the full extension blocks only in its highest implementation level); now "take in the characters of these
  extension blocks / 把这些扩展区的字也收进来".
- ch4 (ZH): "第 11 章有一张对照表" to "一份对照" (ch11 is a list; matches the English).
- ch1 law (ZH): "至少需要能让 2ⁿ 不小于 k 的那个 n" reworded to name the smallest n, as the English does.

No bound number and no test changed. Checks: build OK, `--check` "outputs match the sources", 204/204 model checks,
88/88 browser checks. Verdict: ready to register. Still open (unchanged): web verification of frontier rows f1, f4, f7.
