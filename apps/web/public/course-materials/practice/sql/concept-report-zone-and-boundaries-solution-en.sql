-- Interpret a wall-clock midnight as an instant in the reporting zone before comparing it with timestamps stored as instants.
-- Replace the UTC lower bound with midnight on February 1 in Ho Chi Minh City. Do not add an upper bound yet; this query tests only the start.
-- The local start is January 31, 17:00 UTC. ID 2 falls exactly on it and is included.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id FROM p WHERE posted >= (TIMESTAMP '2026-02-01 00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh') ORDER BY id;
