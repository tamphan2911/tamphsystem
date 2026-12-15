-- Know the actual number a plan should report before running EXPLAIN ANALYZE. Use a read-only example: ANALYZE in EXPLAIN runs the statement.
-- Use the query to check how many rows a filter for i=10 returns. As a separate step, prefix the changed statement with EXPLAIN (ANALYZE, TIMING OFF) and compare actual output with your result.
-- Run in PostgreSQL, then edit the SELECT below.
WITH e AS (SELECT i FROM generate_series(1,10) AS g(i))
SELECT i FROM e WHERE i>=8 ORDER BY i;
