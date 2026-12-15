-- LEFT JOIN preserves a branch without payments as one placeholder. Check an ID on the payment side to distinguish that placeholder from a real payment with a missing amount.
-- Group by the full office key and return both the payment count and the known-amount count.
-- South A has two real payments but only one known amount. South B remains visible with two counts of zero.
WITH o(region, branch) AS (VALUES ('N','A'),('S','A'),('S','B')), p(id,region,branch,amount) AS (VALUES (11,'N','A',40),(21,'S','A',60),(22,'S','A',NULL))
SELECT o.region,o.branch,count(p.id),count(p.amount) FROM o LEFT JOIN p USING(region,branch) GROUP BY o.region,o.branch ORDER BY o.region,o.branch;
