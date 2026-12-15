-- LEFT JOIN preserves a branch without payments as one placeholder. Check an ID on the payment side to distinguish that placeholder from a real payment with a missing amount.
-- Group by the full office key and return both the payment count and the known-amount count.
-- Run in PostgreSQL, then edit the SELECT below.
WITH o(region, branch) AS (VALUES ('N','A'),('S','A'),('S','B')), p(id,region,branch,amount) AS (VALUES (11,'N','A',40),(21,'S','A',60),(22,'S','A',NULL))
SELECT o.region,o.branch,p.id,p.amount FROM o LEFT JOIN p USING(region,branch) ORDER BY o.region,o.branch,p.id;
