-- Partitioning sets which rows belong together. Adding an ordered frame produces a running total without losing the individual rows.
-- Return the running observed subtotal ordered by day, breaking same-day ties by ID. Keep all the output rows.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))
SELECT id,SUM(amount) OVER (PARTITION BY account) FROM p ORDER BY id;
