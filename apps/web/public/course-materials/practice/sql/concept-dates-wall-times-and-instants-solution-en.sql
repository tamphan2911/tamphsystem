-- A posting instant may belong to one UTC date and another local business date. Explicit conversion keeps the report independent of your session timezone.
-- Show the Ho Chi Minh City calendar date instead of the UTC date. Find the rows whose day changes.
-- IDs 2 and 3 cross midnight in the reporting timezone. ID 4 still has no posting instant.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id, TO_CHAR(posted AT TIME ZONE 'Asia/Ho_Chi_Minh','YYYY-MM-DD') FROM p ORDER BY id;
