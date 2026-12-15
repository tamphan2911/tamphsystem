-- Use EXISTS when the question is whether a match exists, not how many matches there are. An ordinary join repeats the outer row for each eligible pair.
-- Return each matching payment exactly once without adding branch data. Do not use DISTINCT to hide repeated join rows.
-- ID 1 qualifies even though the lookup has duplicate matches. A NULL label neither proves nor disproves that a particular account is listed.
WITH p(id, account) AS (VALUES (1,'A'),(2,'B'),(3,'C')), f(account) AS (VALUES ('A'),('A'),(NULL))
SELECT p.id FROM p WHERE EXISTS (SELECT 1 FROM f WHERE f.account=p.account) ORDER BY p.id;
