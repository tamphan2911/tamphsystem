-- One row in the joined result represents one eligible pair. Branch codes repeat across regions, so a branch-only join gives false pairs.
-- Fix the join so each payment pairs with its office only. Compare the number of eligible pairs before and after.
-- Run in PostgreSQL, then edit the SELECT below.
WITH o(region, branch) AS (VALUES ('N','A'),('S','A'),('S','B')), p(id,region,branch,amount) AS (VALUES (11,'N','A',40),(21,'S','A',60),(22,'S','A',NULL))
SELECT o.region, p.id FROM o JOIN p ON o.branch = p.branch ORDER BY o.region, p.id;
