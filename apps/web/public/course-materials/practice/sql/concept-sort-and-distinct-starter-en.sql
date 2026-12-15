-- Filter the eligible population before sorting, then include a unique key before taking the first N rows. This second fixture tests which row survives a tied cutoff.
-- Keep the same posted and known population, but take only one row and prefer the larger payment ID when amounts tie.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id,amount FROM p WHERE status='posted' AND amount IS NOT NULL ORDER BY amount DESC,id LIMIT 2;
