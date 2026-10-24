# BRIEF — #248 Strobogrammatic Number III

- Product verdict: build one bilingual algorithm lesson in the approved LeetCode collection pattern; the user wants a hand-calculable range-count lesson with an honest generator trace.
- Category: algorithms. Stage: university. Target reader: knows strings, recursion, and inclusive ranges; needs to derive mirrored construction.
- Official verification: `https://leetcode.com/problems/strobogrammatic-number-iii/` was opened 2026-10-24T00:00:00+08:00. The page showed “Subscribe to unlock” and did not expose the Premium statement. The catalog supplies id/slug/title/access metadata. See `tests/evidence/official-page.txt`.

## Five fields per step

| Step | Known | One question | Input/output | Action/observation | Conditions |
|---|---|---|---|---|---|
| 0 | Decimal strings and inclusive ranges | What makes a number strobogrammatic? | `low`, `high`; count valid values | Hand-check 69, 88, 96 and a tempting wrong 68 | Digits must remain valid after 180° rotation; no leading zero except `0` |
| 1 | A valid number is determined by mirrored pairs | Why can we build from the outside inward? | Pair choices; complete strings | Inspect pair tree and see each choice fixes two positions | Allowed pairs are (0,0),(1,1),(6,9),(8,8),(9,6); center allows 0,1,8 |
| 2 | Recursive construction | How do bounds prune the count? | `low`,`high`, selected length | Move one reversible frame at a time; count only strings within bounds | Length shorter than bound is automatically inside; equal lengths need lexical comparison |
| 3 | A pruning rule needs a proof | Which branch survives for `low=50, high=100`? | Fresh prediction; revealed answer | Predict then reveal 69/88/96 | Inclusive endpoints; lexical order matches numeric order for equal length |
| 4 | The invariant is visible in every frame | How does the canonical Python map to the trace? | Source and edge cases | Copy/download source; inspect complexity and limits | At most 15 digits; generation count is bounded by pair branching |

## New terms first-use table

| Term | First use | Plain definition |
|---|---|---|
| strobogrammatic | step 0 | A number that still reads as a valid number after a 180° turn. |
| mirror pair | step 1 | The two digits placed at symmetric positions, such as 6 on the left and 9 on the right. |
| lexical order | step 2 | Dictionary-style digit order; for equal-length decimal strings it is numeric order. |
| pruning | step 2 | Rejecting a partial branch once it cannot produce an in-range answer. |
| invariant | step 4 | A fact kept true after every recursive choice: chosen pairs match under rotation. |

Simulation is a deterministic DOM trace of the canonical idea, not execution of the Python submission. The Python source remains the authoritative submission interface.
