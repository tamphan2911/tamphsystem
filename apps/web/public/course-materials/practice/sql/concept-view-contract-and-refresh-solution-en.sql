-- A reusable report must specify its grain and whether it excludes unmeasured values. Use stable column names for consumers; do not depend on an implicit sort order in a view.
-- Design the SELECT behind a one-row-per-branch view: return known_amount and unknown_count, with no stored snapshot. Use an outer ORDER BY for the display.
-- The report's live definition gives South 20 from known entries and flags a missing amount. The lab then checks freshness with an actual database view.
WITH e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL)),
branch_report AS (SELECT branch,SUM(amount) AS known_amount,COUNT(*)-COUNT(amount) AS unknown_count FROM e GROUP BY branch) SELECT branch,known_amount,unknown_count FROM branch_report ORDER BY branch;
