# Author self-check — 2026-10-27

- `python3 leetcode/1194/tests/test_core.py`: pass (SQLite execution of the MySQL-shaped query for the official fixture, tie, zero-score, and 50 seeded cases; source mirror parity). MySQL server execution was unavailable.
- `node --check app.js core.js sql-code.js copy.js`: pass.
- `python3 -B scripts/register_leetcode_lesson.py 1194 --validate-only`: exit 0.
- Static browser route check: `curl -I http://127.0.0.1:18770/leetcode/1194/` returned 200. Playwright executable was unavailable in this environment, so real browser dimensions, zoom, focus, screenshots, and clipboard fallback remain unverified.
- Official public GraphQL capture is in `provenance/official.json`; paid `content` and `codeSnippets` were null. No LeetCode acceptance or independent review is claimed.
