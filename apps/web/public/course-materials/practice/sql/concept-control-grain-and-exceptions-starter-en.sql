-- A matched key and a matched amount are separate checks. If a key exists only on one side, classify missing evidence before computing a difference.
-- Return one status for each key: match, ledger only, or statement only for these inputs.
-- Run in PostgreSQL, then edit the SELECT below.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT k,l.amount,s.amount FROM keys LEFT JOIN l USING(k) LEFT JOIN s USING(k) ORDER BY k;
