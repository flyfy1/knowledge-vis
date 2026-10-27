# Problem 1203 lesson brief

## Product fit and approved contract
- User: a learner who can read arrays, directed edges, and a queue, and wants to reconstruct a correct hard-problem solution.
- Job: understand why item dependencies and contiguous groups require two coupled topological orders.
- Smallest useful outcome: predict one group/item transition, state the invariant, and map it to the official Python3 method.
- Placement: one five-step LeetCode lesson using the approved shared dark bilingual pattern and local simulation.
- Design review: reused lesson pattern and dispatcher adjudication already approve this layout; this author run records no independent acceptance.
- Category: algorithms. Stage: university.
- Official source verified 2026-10-27 via the public problem page and GraphQL `questionData`; statement, examples, constraints, Python3 and Python signatures are captured in `tests/evidence/official-graphql.json`.

## Five-step learning loop
| Step | Known | One question | Input / desired quantity | Action and visible observation | Applies when |
|---|---|---|---|---|---|
| 0 | Items have group labels and prerequisites. | What makes an ordering valid? | Example 1 graph; output sequence. | Inspect a hand-checkable valid sequence and a cycle counterexample. | Dependencies are directed and groups must be contiguous; any valid answer is accepted. |
| 1 | A directed edge means “before”. | Why does one flat item queue fail to enforce blocks? | Same graph, item and group edges. | Toggle the tempting item-only approach and see a cross-group interleaving counterexample. | Group-level precedence is derived from every cross-group edge. |
| 2 | Topological sorting removes zero-indegree nodes. | How do two queues cooperate? | Small presets, group queue and item queue. | Step/reset/end through retained frames; watch group output accumulate and item indegrees fall. | The input graph is acyclic at both levels; a cycle leaves work unprocessed. |
| 3 | The invariant says every emitted prefix is safe. | Can you predict the result on a fresh case? | New 5-item graph with an item cycle inside one group. | Choose, reveal, then change answer; feedback names the blocked queue. | A cycle makes the answer empty; otherwise any Kahn tie order is valid. |
| 4 | The two-level proof is established. | Where is each proof line in Python? | Official `Solution.sortItems` callable. | Open/copy/download exact source and read boundary/cost notes. | Python3 interface and constraints from the official source; local execution is not LeetCode acceptance. |

## Concept dependency / deep-link plan
- Group normalization (assigning fresh IDs to `-1`) first appears in step 1.
- Indegree (number of unmet incoming prerequisites) first appears in step 1.
- Kahn topological order (queue zero-indegree nodes, delete outgoing edges) first appears in step 2.
- Two-level invariant first appears in step 2 and is reused in step 4.

## Simulation/model limits
The browser trace is a deterministic teaching simulation over small presets (n≤8); it does not execute the displayed Python submission. It records the same graph construction and Kahn transitions, but uses retained snapshots so rewind is possible. The official algorithm permits any valid tie order; the simulation uses FIFO queues and therefore shows one valid order, not a unique answer.

## Status record
Author implementation and self-check evidence are local to this folder. Independent review was performed in a separate cold run by `/root/review_1203`; the report is archived in `tests/evidence/independent-review.md`. It found no must-fix issues. This author run still does not claim campaign acceptance.
