-- Know the actual number a plan should report before running EXPLAIN ANALYZE. Use a read-only example: ANALYZE in EXPLAIN runs the statement.
-- Use the query to check how many rows a filter for i=10 returns. As a separate step, prefix the changed statement with EXPLAIN (ANALYZE, TIMING OFF) and compare actual output with your result.
-- The changed query returns one row. Find that actual row count in the plan, but do not treat the estimated cost as elapsed milliseconds.
WITH e AS (SELECT i FROM generate_series(1,10) AS g(i))
SELECT i FROM e WHERE i=10 ORDER BY i;
