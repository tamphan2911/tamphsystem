-- WHERE chooses input records. HAVING chooses output groups after the aggregate is known. Moving a condition from one stage to the other changes the question.
-- Keep only branch groups with at least two posted entries. A posted entry with unknown amount is still an entry.
-- A survives with three rows, including a zero and an unknown amount. Filtering `amount IS NOT NULL` first would answer a different question.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT branch,count(*) FROM p WHERE status='posted' GROUP BY branch HAVING count(*) >= 2 ORDER BY branch;
