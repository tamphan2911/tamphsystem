-- Measure the complete account history in one stage, then filter what you display. A flag can mark a row for review without defining the population used in the measure.
-- Return only flagged rows, retaining each row's running subtotal over the full history.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))
SELECT id,SUM(amount) OVER (PARTITION BY account ORDER BY id ROWS UNBOUNDED PRECEDING) FROM p WHERE flagged ORDER BY id;
