-- A nonnegative CHECK and NOT NULL answer different questions. Trace the predicate first; a CHECK rejects false but does not reject unknown.
-- Change the trace to show which rows pass a rule imposing both nonnegative and known amounts.
-- Run in PostgreSQL, then edit the SELECT below.
WITH s(id, amount) AS (VALUES (1,-4),(2,0),(3,NULL))
SELECT id, CASE WHEN amount >= 0 THEN 'true' WHEN amount < 0 THEN 'false' ELSE 'unknown' END FROM s ORDER BY id;
