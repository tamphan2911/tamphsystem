-- A day-based RANGE includes all rows with the same day. SUM ignores missing values, so keep a separate cumulative missing count when deciding if the subtotal is complete.
-- Add a running count of unknown amounts, using the same day-based frame as the subtotal.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))
SELECT id,SUM(amount) OVER w FROM p WINDOW w AS (PARTITION BY account ORDER BY day_no RANGE UNBOUNDED PRECEDING) ORDER BY id;
