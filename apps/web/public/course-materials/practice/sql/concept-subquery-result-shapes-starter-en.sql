-- Use EXISTS when the question is whether a match exists, not how many matches there are. An ordinary join repeats the outer row for each eligible pair.
-- Return each matching payment exactly once without adding branch data. Do not use DISTINCT to hide repeated join rows.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, account) AS (VALUES (1,'A'),(2,'B'),(3,'C')), f(account) AS (VALUES ('A'),('A'),(NULL))
SELECT p.id FROM p JOIN f ON f.account=p.account ORDER BY p.id;
