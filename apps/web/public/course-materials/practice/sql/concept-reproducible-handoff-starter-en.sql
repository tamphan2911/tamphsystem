-- Prove how the report population relates to the source populations. An independent key count can catch a reconciliation that drops missing-side keys even when totals look plausible.
-- Return the two independent source counts and the count of distinct keys that the handoff must contain.
-- Run in PostgreSQL, then edit the SELECT below.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT (SELECT count(*) FROM l),(SELECT count(*) FROM s);
