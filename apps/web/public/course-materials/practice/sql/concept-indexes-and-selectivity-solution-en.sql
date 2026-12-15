-- Count what the predicate actually selects before proposing an index. A very small eligible portion is one reason an index may help; it does not guarantee that the planner will choose it.
-- Measure the selectivity of the rare status. Report the eligible count and the fraction of the full table it represents.
-- Two of one hundred rows match. On this small source, a scan can still be cheaper; the workshop measures a larger indexed table.
WITH e AS (SELECT i, CASE WHEN i%50=0 THEN 'rare' ELSE 'common' END AS status FROM generate_series(1,100) AS g(i))
SELECT count(*) FILTER (WHERE status='rare'),ROUND(100.0*count(*) FILTER (WHERE status='rare')/count(*),2) FROM e;
