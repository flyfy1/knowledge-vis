WITH player_scores AS (
    SELECT p.group_id, p.player_id, COALESCE(m.first_score, 0) AS score
    FROM Players AS p
    LEFT JOIN Matches AS m ON p.player_id = m.first_player
    UNION ALL
    SELECT p.group_id, p.player_id, COALESCE(m.second_score, 0) AS score
    FROM Players AS p
    LEFT JOIN Matches AS m ON p.player_id = m.second_player
), totals AS (
    SELECT group_id, player_id, SUM(score) AS total_score
    FROM player_scores
    GROUP BY group_id, player_id
), ranked AS (
    SELECT group_id, player_id,
           ROW_NUMBER() OVER (
               PARTITION BY group_id
               ORDER BY total_score DESC, player_id ASC
           ) AS rn
    FROM totals
)
SELECT group_id, player_id
FROM ranked
WHERE rn = 1;
