# Self-check evidence (author run)

- Official access: `tests/evidence/official-page.txt` records Premium lock and GraphQL limits; no paywall bypass.
- Oracle: `python3 -B tests/test_solution.py` — passed random small ranges plus 50…100 and 0…0.
- Trace: `node tests/test_core.js` — passed 50…100 candidates `69,88,96`.
- Source parity: `python-code.js` JSON string exactly matches `solution.py`.
- Syntax: `node --check app.js`, `node --check core.js` — passed.
- Metadata gate: from repository root, `python3 -B scripts/register_leetcode_lesson.py 248 --validate-only` — exit 0.
- Browser: preview served HTML at `http://127.0.0.1:18797/leetcode/248/`; Playwright launch did not complete in this environment, so viewport/keyboard/screenshot checks remain unverified. This is an author self-check limitation, not independent acceptance.
