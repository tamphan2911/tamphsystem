-- Keep the transaction identifier in the projection so that equal amounts are still traceable to separate source rows.
-- Run the query, then return only known, positive amounts while keeping each transaction separate. Which IDs share an amount?
-- IDs 2 and 5 both have 40. Neither a zero amount nor an unknown amount meets `amount > 0`.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id, amount FROM p WHERE status = 'posted' AND amount > 0 ORDER BY id;
