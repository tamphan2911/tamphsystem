-- Use the start of the next period as an exclusive upper bound. Keep unknown timestamps in a separate bucket rather than assigning a fictional date.
-- Fix the month filter so it no longer includes the first instant in March. Identify the missing-time row separately from the query results.
-- ID 3 belongs to March if adjoining reports share the same boundary. ID 4 remains unassignable until the time is recovered.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id FROM p WHERE posted >= TIMESTAMPTZ '2026-01-31 17:00+00' AND posted < TIMESTAMPTZ '2026-02-28 17:00+00' ORDER BY id;
