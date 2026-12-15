-- A reusable report must specify its grain and whether it excludes unmeasured values. Use stable column names for consumers; do not depend on an implicit sort order in a view.
-- Design the SELECT behind a one-row-per-branch view: return known_amount and unknown_count, with no stored snapshot. Use an outer ORDER BY for the display.
-- Run in PostgreSQL, then edit the SELECT below.
WITH e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL))
SELECT id,branch,amount FROM e ORDER BY id;
