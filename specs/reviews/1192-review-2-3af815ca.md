# Independent review: LeetCode 1192

Revision reviewed: `dbcc0dc09d4ff175ddadf05ad74f5a1e9f04c8af`

## Cold walkthrough (before source/tests)

Target reader: basic Python, lists, loops, functions, elementary recursion. Candidate opened in a real Playwright browser at `http://127.0.0.1:18770/leetcode/1192/` (desktop 1280x900). Initial screenshot and step screenshots are in `specs/reviews/1192-evidence/1192-review-2-3af815ca/`.

I read the page as a fresh reader and recorded each teaching step's question, action, visible result, and causal paraphrase:

1. **01 See the failure.** Question shown: “which edge is the only route?” Action: read the worked graph `0–1–2–0` with tail `1–3` and the four removal rows. Observation: removing `0–1`, `1–2`, or `2–0` says “Still connected”; removing `1–3` says “Separated: {a} and {b}”. Paraphrase: a cycle supplies an alternate route, while the tail edge is the sole connection to node 3, so it is the critical edge. The “toggle” is presented as a table; I found no clickable edge control.
2. **02 Baseline and cost.** Question shown: “why does removing every edge and rerunning DFS repeat work?” Action: read the baseline explanation and the tempting-mistake warning. Observation: it says delete each edge and DFS from 0, revisiting the same nodes, with worst case `O(m(n+m))`; it warns that ignoring every edge to a visited node mislabels the cycle. Paraphrase: recomputing reachability per edge is repeated work, and a visited neighbor can be a back edge that preserves connectivity.
3. **03 The low-link invariant.** Question shown: “what exactly does low[u] record?” Action: selected the default “Cycle + tail”, clicked `Next` through frames 1–5, then `End`, `Previous`, `Reset`; selected “Two-edge tail” and reset. Observation: frame text visibly progressed through “Discover node 0, tin=low=0”, “Follow tree edge 0–1”, “Discover node 1…”, “Follow tree edge 1–2”, “Discover node 2…”; the table filled `tin`/`low` values and the end state for the two-edge tail reported bridges `3–4, 1–3`. `Previous` moved from frame 18 to 17 and retained the found bridges; `Reset` returned to frame 0 and dashes. The page states `low[parent] = min(low[parent], low[child])` and bridge test `low[child] > tin[parent]`. Paraphrase: each completed subtree carries its earliest reachable ancestor upward; a strict greater-than means no back edge crosses the parent edge, and the reversible frames expose that state transition. The page explicitly says the trace is a teaching simulation and does not execute the Python.
4. **04 Predict first.** Question shown: “from tin and low, which edge is a bridge?” Action: before reveal I selected “Only 1–3” on the cycle-plus-tail graph, then clicked `Reveal`. Observation: visible feedback says “Correct: use strict >. In the cycle-plus-tail graph, only 1–3 is a bridge.” Paraphrase: the prediction tests the strict inequality and distinguishes a cycle edge from the tail; feedback is only for the preset graph.
5. **05 Map to code.** Question shown: “how does the invariant become the official function?” Action: read the mapping and cost text; I did not yet inspect source during this cold phase. Observation: page says Python uses an explicit stack for pending DFS positions, `tin[v]` for back edges, merges a finished child’s `low`, and appends bridges with strict `>`; cost shown is `O(n+m)` time and `O(n+m)` space; controls offer copy/download/show submission source. Paraphrase: the displayed implementation is intended to preserve the same invariant iteratively, but the trace itself is not the executable code.

### Cold independent checks

Fresh small input chosen independently: path `0–1–2` (the preset “Path”, used as a code check because the UI provides presets rather than arbitrary entry). Prediction before reveal: both edges `0–1` and `1–2` should be bridges because neither has a cycle alternative. I independently traced DFS: `tin=[0,1,2]`, `low=[0,1,2]`, so `low[2]>tin[1]` and `low[1]>tin[0]`; expected output is both edges. Counterexample to the tempting rule “every edge to a visited node is a bridge”: cycle `0–1–2–0`; prediction is no cycle edge is a bridge, because the back edge lowers the ancestor reachability. The page's warning agrees, but the independent code check and source audit below are still required.

Cold interaction evidence captured: default and progressed desktop screenshots, two-edge-tail end/rewind/reset state, and Chinese locale screenshot. No source, brief, tests, prior reviews, or author claims were read before this section was written.

## Source, contract, and test audit

The reviewed checkout is exactly the requested revision (`git rev-parse HEAD` = `dbcc0dc09d4ff175ddadf05ad74f5a1e9f04c8af`). `lesson-entry.json` has the required single complexity string `O(n+m) time; O(n+m) space`; the safe preflight command was run from the repository root:

```text
python3 -B scripts/register_leetcode_lesson.py 1192 --validate-only
exit 0 (no output)
```

The canonical source is Python and matches the official `Solution.criticalConnections(self, n, connections)` interface recorded in provenance. No `language-contract.json` is needed for this Python lesson. The implementation is iterative: it stores `(node, next adjacency index)` frames on a heap list, tracks edge IDs to skip only the parent edge, merges `low` on child completion, and uses `low[child] > tin[parent]`. Direct execution on independent cases produced: single edge `[[0,1]]`; path `[[0,1],[1,2]]` (reverse order); triangle `[]`; cycle-plus-tail `[[1,3]]`. The official depth boundary `n=100000`, path edges `[[i,i+1]...]` returned 99,999 bridges without `RecursionError`. The repository test module's three test functions (including seeded oracle cases and the depth boundary) were invoked directly and passed. `python3 -m pytest` could not run because pytest is not installed; this is a tooling limitation, not a claimed pytest pass.

Exact source transfer checks passed. `solution.py`, the decoded `window.PYTHON_SOURCE`, and the rendered `#pythonCode` `textContent` were byte-identical (1,659 bytes; SHA-256 `6e6800c6c6e7e59159adee5227ee383182e219bcf6cf7c48b08e1d452c6b220b`). The `solution.py` download response was HTTP 200 and byte-identical. With clipboard writes forced to reject, the real Copy control exposed a focused fallback textarea containing all 1,659 bytes. The candidate's source text correctly says the trace is a simulation, so the visual was not treated as executable evidence.

Preset trace checks independently matched hand calculations: cycle-plus-tail ended with only `1–3`; two-edge tail ended with `1–3` and `3–4`; Path ended with `0–1`, `1–2`, `2–3`; Two blocks ended with only `2–3`. `End` reached the terminal frame, `Previous` rewound one frame while retaining the bridge list, and `Reset` returned to frame 0 with no bridges. Changing a preset reset the trace and invalidated prediction feedback. I checked both a wrong prediction and the correct prediction before reveal; feedback used the selected answer and was localized.

After a revealed answer, changing the radio choice hid the old feedback and re-enabled `Reveal`, so stale correctness text was not retained.

The English and Chinese pages preserve the same invariant, strict inequality, explicit-stack mapping, controls, and cost. A Chinese → English round trip preserved the selected page state and yielded localized H1s (`关键连接`, `Critical Connections in a Network`); the document title remained `#1192 · Critical Connections`. The related links resolve to `../51/#step3` and `../802/#step2`.

Responsive/keyboard evidence is saved only in the exclusive evidence directory: screenshots at 320, 390, and 1280 CSS px, 200% zoom, initial/progressed frames, Chinese, and clipboard fallback. At each width `document.scrollWidth === clientWidth`; the 320px screenshot shows wrapped controls, table, formulas, and disabled labels remaining legible. Tab traversal reached language buttons, official link, step links, graph select, and trace controls. Computed disabled controls had opacity `0.4` while retaining readable text. The official LeetCode URL was opened normally, but the live page returned a Cloudflare security-verification screen in this environment; the repository's recorded official statement/provenance supplied the visible statement, examples, constraints, and Python interface for the audit.

### Prior finding closure

`L1192-R1-RECURSION` from the prior revision is **closed for this candidate**. The exact canonical source now uses an explicit heap stack, and the independent 100,000-node path execution plus the repository depth test passed. The displayed, embedded, copied, and downloaded source all contain that same iterative implementation. This closure does not rewrite the prior report.

## Scores and finding status

Scores (0–4, in frozen order): **3, 3, 4, 3, 4, 4**.

- **Problem, terms, hand calculation — 3/4 (15 weight):** input units, undirected edges, output, a cycle-tail hand result, and limits are visible. The page omits the official lower bound `n−1 ≤ |connections|`, so the constraints are slightly incomplete.
- **Causal derivation and saved work — 3/4 (20):** baseline repeated work, low-link definition, merge, strict bridge test, and a tempting cycle mistake are explicit; the code bridge is concise rather than a full line-by-line derivation.
- **Maintained state and correctness — 4/4 (20):** frame tables, edge IDs, parent-edge exclusion, back-edge update, child merge, strict boundary, termination, and deep-path executable behavior agree.
- **Interaction and visual meaning — 3/4 (20):** prediction-before-reveal, preset changes, End/Previous/Reset, retained bridge state, and locale state preservation work. The graph input is preset-only and the edge-removal “toggle” is a static table, limiting transfer interaction.
- **Transfer to Python and cost — 4/4 (15):** canonical Python is faithful, iterative and recursion-safe at the official boundary; source and download parity and fresh runtime cases pass; `O(n+m)` time/space matches the actual arrays, adjacency, frame stack, and output.
- **Bilingual and device access — 4/4 (10):** equivalent English/Chinese reasoning, localized headings, keyboard reachability, readable disabled states, and 320/390/desktop plus 200% zoom checks were observed.

Weighted score: **86.25/100**. No required finding remains open. The lower-bound constraint omission and preset-only/static first table are recorded limitations rather than correctness blockers.

## Conclusion

Outcome: **accepted** for revision `dbcc0dc09d4ff175ddadf05ad74f5a1e9f04c8af`, subject to the evidence and environment limitations recorded above. This is an independent lesson review, not a claim of novice comprehension or a successful LeetCode submission.

