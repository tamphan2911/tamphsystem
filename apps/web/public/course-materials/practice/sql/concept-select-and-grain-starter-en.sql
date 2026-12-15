-- Keep the transaction identifier in the projection so that equal amounts are still traceable to separate source rows.
-- Run the query, then return only known, positive amounts while keeping each transaction separate. Which IDs share an amount?
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id, amount FROM p WHERE status = 'posted' ORDER BY id;
