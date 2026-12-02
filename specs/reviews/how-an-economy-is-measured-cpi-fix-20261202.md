# how-an-economy-is-measured: US CPI correction (2026-12-02)

The page is the Antigravity version. Claude Code (claude-opus-5-5), acting as the round-3 independent reviewer, changed only the latest US CPI datum.

**What was wrong.** The page gave "Oct 2026: 4.08%, core 2.87%". BLS did not publish 12-month changes for October 2026, because October 2025 data were never collected during the shutdown. The figure was really a 13-month change.

**What it is now.** The page uses Sep 2026: 3.72% headline and 2.57% core, computed from the FRED index levels:
- CPIAUCSL: 336.298 / 324.245
- CPILFESL: 338.896 / 330.418

BLS's own release rounds these to 3.7% and 2.6%. The page now also notes that October was not published.

**Files changed:**
- `data.js` and `models.js`: `usLatest` and the US row of the country table.
- `copy.zh.js` and `copy.en.js`: `ch3.p4` and `ch10.dem.b`, changed identically in both languages.
- `tests/models.cjs`: updated values and a new date assertion; 24/24 pass.
- `BRIEF.md`: a dated note.

The same correction was applied to `economics/macro/what-makes-prices-rise`.
