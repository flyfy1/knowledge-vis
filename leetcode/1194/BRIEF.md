# 1194 Tournament Winners — BRIEF

- Category/stage: database + pandas / university. Target: readers who know SELECT, GROUP BY, and joins.
- Official access: public GraphQL on 2026-10-27 returned questionId 1318, paidOnly=true, title, Hard, topic Database, and the official example fixture; `content` and `codeSnippets` were null. We do not bypass the paywall. The schema/tie rule are recorded from the public fixture plus the lesson's provenance note; code interface remains MySQL as indicated by the official problem's SQL category.
- Learning loop: hand-sum one group → normalize two score columns into one player/score stream → aggregate and rank with a deterministic tie-break → predict a fresh tie → map each state to canonical MySQL.

| Step | Known | One question | Input/output | Action/observation | Conditions |
|---|---|---|---|---|---|
| 1 | Players belong to groups; each match has two score columns | What does “winner” mean after all matches? | Small official fixture; group 1 totals → winner | Reveal match contributions one at a time; totals visibly accumulate | Scores are points, player ids unique |
| 2 | A player can appear in first or second position | How can both positions become one additive stream? | Matches → `(player_id, score, group_id)` rows | Toggle normalized rows; see no score is dropped | Players in each match share a group |
| 3 | We can sum each player | How do we choose one row per group with ties? | Totals → ordered rows | Step through aggregate and rank; tie resolves by smaller id | `SUM(score)` and order `score DESC, player_id ASC` |
| 4 | Ranking rule is known | Can you predict a fresh tie before reveal? | Group 4: ids 8 and 11, both 4 points | Select answer, reveal, then change choice | Tie means lowest player_id |
| 5 | State transitions are proven | What exact query is submittable? | MySQL schema → query | Inspect/copy/download; browser trace is simulation only | MySQL 8 window functions; any output order accepted |

New terms: total points = sum of a player's scores; normalization = stacking first/second score columns into rows; window rank = ordering rows within each group without collapsing them; deterministic tie-break = a secondary order that picks the smallest id.

Design verdict: reuse the approved five-step database lesson skeleton; keep a local renderer and no universal framework. P0 is bilingual readable trace, prediction, source parity, and keyboard-safe controls. P1 is responsive layout and contrast evidence. P2 decoration is deferred.
