# BRIEF: how-qr-codes-work (R5)

Question: a few hundred black and white squares; why does a code with a stain on it still read? Twelve chapters, six labs, twelve static diagrams. Chapter 12 (the algebra) is optional and last.

## Sources opened (year; what was read)

- ISO/IEC 18004:2006, public copy at https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.18004.2006.pdf (124 pages; text extracted, tables 8, 9, 11 and figure 23 looked at as page images). Annex I figures are blank in that copy. The current edition is the fourth (2024), not read.
  - Table 8: L 7, M 15, Q 25, H 30 "approx.". Section 6.5.1: e + 2t <= d - p; values of p for the smallest codes; version 6-H: 56 of 172 = 32.6%.
  - Section 6.8: masks and penalties. Section 6.9 and Annex C: format squares, two copies, up to 3 bits corrected. Annex I.2: 01234567 in 1-M. Its step 5 prints the pattern as "011" once, but step 4 and the bits say 010. Annex K.2: choosing a level. Quiet zone 4X.
- Nayuki, "Creating a QR Code step by step": https://www.nayuki.io/page/creating-a-qr-code-step-by-step
- Denso Wave (read December 2026): https://www.qrcode.com/en/history/ (Hara and one other person; a year and a half; 1994; ratio survey; patent rights kept but not exercised; AIM 1997, JIS 1999, ISO 2000), https://www.qrcode.com/en/faq.html (free use, no licence; trademark is the words, not the pattern; warning on overlaid pictures), https://www.qrcode.com/en/patent.html (free as long as JIS or ISO is followed), https://www.qrcode.com/en/about/version.html, https://www.qrcode.com/en/about/error_correction.html (percentages are of codewords), https://www.qrcode.com/en/codes/rmqr.html and https://www.denso-wave.com/en/adcd/info/220525_info.html (rMQR, May 2022).
- US patent 5,726,435: https://patents.google.com/patent/US5726435A/en (five inventors, two applicants, filed 14 March 1995). Google's "expired" label is not used in the text.
- European Patent Office, inventor award 2014, popular prize: https://www.epo.org/en/news-events/european-inventor-award/meet-the-finalists/masahiro-hara-motoaki-watabe-tadao-nojiri
- IEEE Spectrum (13 November 2020), Go story, second-hand from an NHK programme: https://spectrum.ieee.org/how-a-board-game-and-skyscrapers-inspired-the-development-of-the-qr-code
- First checkout scan, 26 June 1974, 8:01: https://www.history.com/this-day-in-history/barcode-scanner-invention-first-use
- GS1 guideline 1.2 (December 2026), first part only: https://ref.gs1.org/guidelines/2d-in-retail/ (goal: end of 2027; linear barcodes "will not go away"; expiry date and batch number).
- EU Digital COVID Certificate, signed codes: search extract of the Commission's Q&A (qanda_21_2781) only.
- People's Bank of China, trial rules for barcode payments (in force 1 April 2018), articles 12(4) and 15: https://www.gov.cn/gongbao/content/2018/content_5299609.htm . Later changes not checked; the text says so.
- Safety: UK NCSC 8 February 2024 https://www.ncsc.gov.uk/blog-post/qr-codes-whats-real-risk ; FTC 6 December 2023 https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information and 20 August 2026 https://consumer.ftc.gov/consumer-alerts/2026/08/unexpected-package-you-got-could-be-brushing-scam ; FBI IC3 18 January 2022 https://www.ic3.gov/PSA/2022/PSA220118 and 31 July 2025 https://www.ic3.gov/PSA/2025/PSA250731 ; criminal investigation bureau of China's Ministry of Public Security, 15 December 2025, reprint https://www.peopleapp.com/column/30050987467-500007257952

## Models and how they were checked

The code in models.js was written for this page, without a library. Three expressions (small-square places, version bits, format bits) take the same form as Nayuki's generator (MIT); models.js and the footer credit it. Scratch checks (not in the repo, because they need outside readers):

- Annex I example: 26 codewords, format squares and pattern 010 all match.
- 1,280 codes (versions 1 to 40 x 4 levels x 8 patterns; digits, capitals, mixed Chinese and English): Apple Vision (VNDetectBarcodesRequest) 1,280 right; jsQR 1.4.0 (Apache-2.0, scratch only) 1,272. Its 8 misses are all 23-L; the page's block table for 23-L matches table 9 of the standard and Vision reads them.
- Exactly t and t + 1 wrong codewords in one block, ten version and level pairs: jsQR, Vision and the page agree. For 1-L, 1-M and 2-L jsQR repairs one more than the standard allows, as the text says.
- 1,440 random stains (version 3; four levels; round ink, white paper, specks): page says "too much spoiled" 150, read by neither outside reader; page reads 1,018, neither reads 86; page finds no code 272, 13 read by at least one. No reader ever returned a wrong text.

Privacy: typed text is drawn on the canvas only. tests/browser.cjs types a marker and checks the page's text, HTML, address, title, storage, cookies and requests. The site's analytics (google-analytics.js, integ-gtm.js) send no typed text: that rests on reading the two scripts and on finding nothing in window.dataLayer, not on traffic to the live site. Selecting a passage for a reader's note cannot catch it either, because it is not in the page's text.

Codes shown by default hold plain words only: DIRT IS FINE, KNOWLEDGE GRAPH, STILL READS WITH DIRT, PLAIN WORDS (plus twenty 0s and sixteen As). No address.

## Graph

Concepts: qr-finder-timing-patterns, qr-perspective-sampling, qr-data-encoding-modes, qr-error-correction-levels, qr-masking, qr-link-fraud, and the frontier two-dimensional-code-frontier. The aliases「二维码为什么脏了还能扫」and "why qr codes still scan when damaged" already belong to reed-solomon and are not reused.

Proposed edges:
- bitmap-pixels-channels > qr-data-encoding-modes : prerequisite (chapter 4)
- reed-solomon > qr-error-correction-levels : applied in (chapters 5, 6, 12)
- hamming-code > qr-error-correction-levels : contrast (chapter 5)
- information-entropy > qr-data-encoding-modes : related (chapter 4)
- picture-plane-projection > qr-perspective-sampling : prerequisite (chapter 3)
- matrix-transform > qr-perspective-sampling : related (chapter 3)
- sampling > qr-perspective-sampling : related (chapter 3)
- modular-arithmetic-finite-fields > qr-error-correction-levels : prerequisite (chapter 12)
- passkeys-webauthn > qr-link-fraud : related (chapter 11)
- qr-finder-timing-patterns > qr-masking : related (chapter 8)

The plan asks for 9 to 11 chapters; the optional algebra makes a twelfth.

Pages that should link back: how-much-a-wire-can-carry ch8 (to #ch6), how-everything-becomes-bits (the sentence on error correction, to #ch5), inside-a-phone#ecc (to #ch7), how-web-login-works ch8 (to #ch11), how-perspective-works ch1 (to #ch3).

Overlap to watch: the live Reed-Solomon chapter gives the same 7/15/25/30% "of the codewords". This page agrees and goes on to area. That chapter evaluates a polynomial at many points; chapter 12 here uses the generator form of the standard and says that they look different.

Status 2026-12-24 (writer): written, built in a scratch copy of the current site, and tested; waiting for review and registration.

Status 2026-12-24 (reviewer): READY. Cold read in both languages, then checks in a scratch copy of the current site.

- Encoder: 1,280 codes (40 versions x 4 levels x 8 patterns; eleven texts in Latin, Chinese, Cyrillic, Hebrew, Arabic, Japanese, Korean, Greek and emoji) equal node-qrcode's square for square; ZXing 1,280/1,280; Apple Vision 150 of a sample of 151 (it missed one, version 36-M with a short Japanese text, at five picture sizes; ZXing and jsQR read it and node-qrcode draws the same squares). All 160 rows of the block table equal node-qrcode's; 23-L equals table 9 of the standard, looked at as a page image (4 x (151,121,15), 5 x (152,122,15)).
- The 8 misses of jsQR at 23-L are jsQR's: it has 74 for the fourth row of small squares where Annex E of the standard has 78. With that put right it reads 8/8.
- Damage: ZXing's matrix decoder, as a second judge, gives the same largest middle squares (5, 7, 9, 11) and best patches (9, 11, 12, 14). Of 480 fresh random stains the page can recover 260; Vision and jsQR both miss 22 of them. "Too much spoiled": 117, read by neither. A wholly covered corner square (7 or 8 wide): 48 codes, read by neither. The lab now says in its own caption that recoverable text is no promise that a phone scans the code.
- Privacy: page served at its published address with the analytics scripts and the tag container running, and the hits stopped locally: the typed text is in no request, storage, cookie or dataLayer, nor in what the reader-notes code can select.
- Corrected: "no level will save it" for a covered corner; the remainder in chapter 12 needs n zeros added first; the claim that no outside code was used (three expressions have the form of Nayuki's MIT code, now credited); China's notice No. 259 of 2021, in force 1 March 2022, added (https://www.gov.cn/zhengce/zhengceku/2022-02/25/content_5675558.htm); the 1995 US patent's term ended on 14 March 2015 by the dates on its Google Patents page; the EU certificates ran from 1 July 2021 to 30 June 2023 (https://commission.europa.eu/strategy-and-policy/coronavirus-response/safe-covid-19-vaccines-europeans/eu-digital-covid-certificate_en); the line in the chapter 2 lab could lie off the picture (it now takes the other side, and the caption says so when both sides miss).
- Links: the sentence on text messages pointed to the chapter on pictures in how-everything-becomes-bits; it now goes to #ch5, with #ch6 for photos.
- Fraud: the make-a-code lab does no more than any generator (up to 60 characters, no logo, no saving), and the text gives no method for tampering.
- Open: the 2024 edition is still unread; whether the 500-yuan cap changed later was not found; no scan with a real phone was made.

Built-By: Claude Code (claude-opus-5-6, thinking: thinking unavailable); writer, with corrections by a separate reviewing agent of the same model
Verified-By: Claude Code (claude-opus-5-6), independent review by a separate agent: facts, encoder, labs, algebra, privacy, both languages, 320 px
