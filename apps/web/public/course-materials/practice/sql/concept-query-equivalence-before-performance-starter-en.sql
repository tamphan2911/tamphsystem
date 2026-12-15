-- Two report totals can agree while individual rows differ. Test changes in row membership in both directions before comparing query plans.
-- Reverse the difference so it returns IDs only in the explicit missing-inclusive policy. Explain why a one-sided test initially returns no IDs.
-- Run in PostgreSQL, then edit the SELECT below.
WITH e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL))
SELECT id FROM e WHERE amount>=0 EXCEPT SELECT id FROM e WHERE amount>=0 OR amount IS NULL;
