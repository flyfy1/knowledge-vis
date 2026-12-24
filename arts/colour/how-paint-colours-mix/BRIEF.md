# BRIEF · how-paint-colours-mix

Status 2026-12-24 (writer): draft, zh and en, 11 chapters, 6 labs, 9 diagrams, 1 table. Not registered, nothing committed.
One question: why does a paint mixture look the way it does, and how do you choose paints for purple, brown and the rest?
Order of the argument: light both paints spare → absorption and scattering, tested on unseen films → purple → brown → mud → strength → hue shifts → choice of three → layers → open questions → chart and method.

## Data
- github.com/fligt/revigo-spectra, commit f09ed729f0826f0161b70ecb125fe597b31ea297. LICENSE read: CC0 1.0 Universal (GitHub's API agrees). The README asks for a citation of the article; given in the footer.
- SHA-256 (first 8): LICENSE a2010f34, mix.txt b8792028, spectra.txt 7cd24814. `tools/films.json` holds the 55 films used; `tools/fit.cjs` rebuilds `data.js` from it. `tools/reach.cjs` then writes `reach.js` (the outlines of chapter 8), and `tools/figures.cjs` draws the diagrams and the table. `--check` reruns only the figures; the model test compares `reach.js` with the model.
- **No film mixes two coloured pigments.** Every such mixture on the page is labelled as a prediction. Films with one colour plus zinc white or bone black were measured.
- Held out of the fit: 04C 05C 06C 09C 10C 11C 12C 13C 13G 14C 15B (colour with zinc white). Over white, colour difference 0.9–9.2, averaging the light 29–68; over black up to 9.4.
- Weakest: ultramarine. The pure film is 34 away from the fit; the authors could fit the 51% film only as 39%.
- The planning brief had slightly different errors: it used k2 = 0.6. The page uses the paper's k1 = 0.04, k2 = 0.49; a run with 0.6 gave nearly the same errors.
- `ChromeYellowOtero` is the data set's name for the lemon chrome yellow. Mixbox is CC BY-NC: no code or data taken.

## Sources and how each was read
| Claim | Source | Read |
| --- | --- | --- |
| Films, constants, ultramarine, cochineal, irises, poisons | Geldof et al. 2018, Heritage Science 6:17, nature.com/articles/s40494-018-0181-6 | full text |
| Rule for mixtures (weighted sums of K and S) | Duncan 1940, Proc. Phys. Soc. 52:390, as given in Geldof et al. | second-hand |
| Theory; white sensitive to traces | Kubelka & Munk 1931, tr. Westin, graphics.cornell.edu/~westin/pubs/kubelka.pdf | full text |
| Greens; five paints; 1 grain to 125,000 of water | Boyle 1664, gutenberg.org/ebooks/14504, exp. XII, XVIII, XXIV | the passages |
| Aguilon 1613; vermilion and purple; carmine | Simonini 2025, BJHS Themes 10:191–210, doi 10.1017/bjt.2025.1 | nearly all, through a page reader |
| Prussian blue 1:200 to 1:400 | Kirby & Saunders 2004, National Gallery Technical Bulletin 25 | the passages |
| Acrylics shift in hue; 19 paints measured, 770 spectra computed from them | Berns, Artist Paint Spectral Database, RIT | full text |
| Mixbox; grey in painting software; limits | Sochorová & Jamriška 2021, doi 10.1145/3478513.3480549 | full text |
| Errors 8–12 (Kubelka–Munk, physical charts, table 1) on charts of one dried layer over another, not stirred paint | Lu et al. 2014, RealPigment, NPAR, pixl.cs.princeton.edu/pubs/Lu_2014_RPC | full text |
| 8,421 samples, 43 pigments; about 1 in the paper's own space, checked on mixtures with white only; no K or S | Tricas-Ranchal et al. 2025, doi 10.1016/j.dyepig.2025.113240, manuscript at zaguan.unizar.es/record/162937 | full text (reviewer) |
| Watercolour network | Chen et al. 2019, arXiv:1904.00275 | abstract |
| Orange paper turns brown | University of Colorado physics demonstration page, physicslabs.colorado.edu/demos/optics/the-eye/physiology/color-perception/ | page |
| Brown in experiments | Shinomori & Werner 2023, doi 10.1364/josaa.480021; DeLawyer, Morimoto & Buck 2016, JOSA A 33:A123 | abstracts |
| Hair dye forms in the hair | Corbett 1984, J. Soc. Cosmet. Chem. 35:297 | abstract |
| Vermilion is mercury sulfide | University of Bath data set, doi 10.15125/BATH-00183 | page |
| Chromates | NIOSH Pocket Guide npgd0138 | page |
| D65, observer | CIE, doi 10.25039/CIE.DS.hjfjmt59 | data file |

Not read: IARC, ECHA and EU pages (blocked or unreadable). No 2026 research paper on the topic found; chapter 10 says so.
Without a source of their own: the studio advice (strong into weak, brown or ochre to shade yellow, which tubes to buy, glazing), marked in the text where it goes beyond the model.

## Models: the page's own choices
Names of colours and their borders; differences of 2 ("hard to see") and 5 ("close"); the target recipes; the surroundings model of chapter 4 (the surround counts as white; names change at lightness 58 and 100); the comparison set of chapter 8; 100 µm over white in chapter 6. The outline of chapter 8 is searched, not proved; the test sends 20,000 other blends per set against it.

## Links proposed for the registrar
Outgoing: what-colour-is, inside-a-phone, how-a-camera-makes-a-picture, exponents-logarithms. Pages that could link back: what-colour-is#ch3 (its last paragraph names Kubelka–Munk), inside-a-phone#screen, how-pixels-reach-a-screen, how-a-camera-makes-a-picture#ch8, why-oil-and-water-dont-mix.
Concepts leave these aliases to others: 减色混合, 三原色原理, 光的混合和颜料的混合, 颜料为什么有颜色.

## Traps for a later editor
- Do not write that yellow and blue "were measured" to give green. No published test of stirred two-colour mixtures was found; Lu 2014 (layers) and Tricas-Ranchal 2025 (with white) are not such tests.
- Every lab that shows much ultramarine adds the string `ultra`; lab 9 adds `ch9.say.ultra` when a measured film contradicts "hides" (ultramarine, cobalt blue). The 114% of chapter 8 comes from other fits of ultramarine, recomputed in tests/models.cjs.
- Pure cochineal, viridian and Prussian blue are nearly black in a thick layer. A pigment's name is not its colour.
- Below colour strength 12 the page gives no hue name; hue is noise there.
- Swatches always carry a name and a number; lines differ in dash as well as colour.
- `app.js` t() keys for paints and colour words are listed in page.json `dynamicKeys`.

Status 2026-12-24 (reviewer): READY. Data compared with the pinned download (55 films, no differences; LICENSE is CC0 1.0, while settings.ini of the same repository still says apache2 for its code). data.js and reach.js come out byte for byte from tools/fit.cjs and tools/reach.cjs. An own model in Python gives the same misses (CIE 1976: 0.9 to 9.2; CIEDE2000: 0.6 to 4.0). Corrected: the two studies above that were cited as tests of two-colour mixtures, the acrylic data, the warnings about ultramarine, the irises, the National Gallery test strips, the poison paragraph (facts only) and the marks on studio practice. Fixed: choosing bone black in lab 9 stopped every lab on the page, because no film of pure bone black exists; that option is gone.
Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of claims, sources, models, both languages, graph names, browser tests and screenshots
