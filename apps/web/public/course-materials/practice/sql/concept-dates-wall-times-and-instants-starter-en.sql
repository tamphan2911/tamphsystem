-- A posting instant may belong to one UTC date and another local business date. Explicit conversion keeps the report independent of your session timezone.
-- Show the Ho Chi Minh City calendar date instead of the UTC date. Find the rows whose day changes.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id, TO_CHAR(posted AT TIME ZONE 'UTC','YYYY-MM-DD') FROM p ORDER BY id;
