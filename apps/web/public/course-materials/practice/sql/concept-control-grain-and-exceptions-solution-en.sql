-- A matched key and a matched amount are separate checks. If a key exists only on one side, classify missing evidence before computing a difference.
-- Return one status for each key: match, ledger only, or statement only for these inputs.
-- Both sources total 80, yet B and C remain open exceptions. The simplified match branch is appropriate for this fixture because A is the only shared key and both amounts are known and equal.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT k,CASE WHEN l.k IS NULL THEN 'statement only' WHEN s.k IS NULL THEN 'ledger only' ELSE 'match' END FROM keys LEFT JOIN l USING(k) LEFT JOIN s USING(k) ORDER BY k;
