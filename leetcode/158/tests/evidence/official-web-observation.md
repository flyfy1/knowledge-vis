# Official page observation

Access date: 2026-10-18. Source:
https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/

The web browsing tool opened that exact official URL. Its extracted page showed
login, Description/Editorial/Solutions tabs and the following access notice:

> Subscribe to unlock.

It also stated that a premium subscription is needed to view the question.
No statement, constraints, worked example outputs, or language selector/interface
were exposed in that observation. This is a transcription of the browsing-tool
result, not a screenshot or a successful authenticated capture.

The separately reproducible anonymous HTTP request received 403; its body is
`official-page.html`. Public GraphQL returned HTTP 200; `graphql.json` is the
unmodified response and `graphql-request.json` contains the exact query.
`access-summary.json` records the timestamp and observed missing fields.

The GraphQL response exposes example test inputs and a manual harness metadata
language list, including python/python3 and typescript. These do not establish
expected example results, complete constraints, read4 semantics, or a callable
submission signature. Both content and codeSnippets are null. No selected
canonical language or verified language contract is claimed.
