# Author self-check evidence

- Official evidence: `tests/evidence/official-graphql.json`, fetched 2026-10-27 from the public LeetCode GraphQL `questionData` query. It records the statement, constraints, examples, and all observed language snippets including Python3’s `Solution.sortItems` signature.
- Metadata/source gate: `python3 -B scripts/register_leetcode_lesson.py 1203 --validate-only` → exit 0.
- Canonical solution: `tests/self-check.py` runs the Python solution against both official examples and 40 seeded small cases; an independently written permutation oracle checks existence, dependency direction, and contiguous groups → `self-check ok`.
- Browser matrix: `tests/browser-matrix.js` against `http://127.0.0.1:18770/leetcode/1203/` at 320, 390, and 1280 px. All four presets exercised with reset/endpoints, both locale toggles, and no console/page errors. Outputs: official valid sequence, empty cycle, valid ungrouped blocks, empty inside-group cycle.
- Visual inspection: `tests/browser-320.png` and `tests/browser-390.png` inspected after generation. Focused controls remain readable and the trace retains the emitted prefix.
- Source parity: preflight verifies `python-code.js` is the exact JSON-encoded contents of `solution.py`; copy/download use the same `window.PYTHON_SOURCE`.
- Boundary notes: all `-1`, no edges, cross-group cycle, and within-group cycle are covered by the implementation/tests/presets. Browser trace is explicitly a simulation and not execution of the submission.
- Status: author self-check only. Independent review is required and not claimed here.

- Finding closure candidate (REV-1203-01): added the rendered `code-bridge` under the trace. After the first **Add next group**, both locales show frame 1 (`6 → 3 → 4`) and exact source statements for `queue.popleft()`, the `nxt in allowed` zero-indegree guard, `answer.extend(order)`, and the generic `indegree[nxt] -= 1` release (instantiated as group indegree after the block). `tests/browser-check.js` now asserts those strings in zh and the frame label in en; the browser run passed with no errors. This maps the visible transition to the causal Python operations without claiming independent acceptance.
