-- Filter the eligible population before sorting, then include a unique key before taking the first N rows. This second fixture tests which row survives a tied cutoff.
-- Keep the same posted and known population, but take only one row and prefer the larger payment ID when amounts tie.
-- ID 5 wins the tie with ID 2. The change in row membership is deliberate, not a duplicate-removal operation.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id,amount FROM p WHERE status='posted' AND amount IS NOT NULL ORDER BY amount DESC,id DESC LIMIT 1;
