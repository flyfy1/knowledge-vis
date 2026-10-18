# #158 — Read N Characters Given read4 II - Call Multiple Times

Status: **blocked before implementation**. Author run only; no independent
acceptance, implementation readiness, or LeetCode submission is claimed.

Official source: https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/

## Product boundary and approved contract

Reuse the existing `/leetcode/<id>/` collection lesson pattern, common.js locale
and controls, and exact shared style.css tokens after the source gate is met.
Category: leetcode (problem catalog category: algorithms). Stage: university.
Reader: someone who knows basic programming and wants to reconstruct the verified
problem's reasoning and transfer it to an officially supported submission.
Smallest useful outcome: one complete bilingual lesson with a hand calculation,
causal explanation, reversible simulation, fresh prediction and executable source.
Validation occasion: author checks followed by a separate cold reviewer run.

The existing design review and dispatcher adjudication in
`../../specs/reviews/leetcode-all-hard-design-review.md` approve reuse. They do
not approve guessing inaccessible problem contracts. No new layout, shared
framework, registry change, or separate product is proposed.

## Source gate and observed evidence

On 2026-10-18, the official page's browsing-tool view displayed a premium access
notice. A direct anonymous HTTP capture returned 403. The official public GraphQL
endpoint returned HTTP 200 with questionFrontendId 158, difficulty Hard,
isPaidOnly true, content null, translatedContent null, and codeSnippets null.
See `tests/evidence/official-web-observation.md`, `graphql.json`, and
`access-summary.json` for the separate observations and timestamps.

Metadata mentions python/python3 and typescript, but the actual language
selector, submission signature and runtime contract are unavailable. Missing
Python support is not the blocker. Statement, constraints, full examples with
expected outputs, supported callable interface, and exceptions cannot yet be
verified. No language is selected and no canonical solution is invented.

## Implementation plan held at source gate

Highest-return work is establishing the exact original contract first. The
lesson sequence, five fields per step (known information, single question,
input/output, action/observation, conditions), terminology dependency table,
actual values, wrong-rule counterexample, invariant and costs must be derived
from that verified contract. They are intentionally not authored from the title.

- P0: Obtain authorized source evidence; then write the complete problem-specific
  teaching brief before implementation. Deliver bilingual accessible interactions,
  canonical source/mirror, metadata and independent-oracle/browser self-checks.
- P1: Add useful local refinements only after P0 passes.
- P2: No decoration needed for the current source-blocked state.
- Deferred: all runtime files and lesson metadata until the source is verified;
  independent review remains a separate run; publication is outside author scope.

A simulation will be explicitly distinguished from execution of the actual
submission. Canonical selection will follow Python > TypeScript > required
native, based on observed official interfaces. Exact palette/type/spacing values
will be copied from the shared token contract before adding any local CSS.

## Next needed input

Provide an authorized official capture of the complete statement (including
constraints, examples and notes) and the actual language selector/starter code,
preferably the Python interface if supported. Alternatively restore normal
authorized access through the designated owner workflow. Do not send credentials
or bypass the premium gate. Preserve this problem in the all-Hard scope.

## Verification boundary

`tests/capture_official.py` reproduces anonymous official access checks. Set
OUTPUT_DIR to a new directory to preserve the evidence frozen in this folder.
No lesson exists yet, so no solution, simulation, browser-interaction, contrast,
source parity or learner-comprehension checks are claimed. The mandatory metadata
preflight is recorded separately in `tests/evidence/preflight.json`; failure is
expected because verified lesson metadata cannot yet be produced.
