-- Use a PostgreSQL practice database in one connection.

-- Specify local dates and zones → convert each midnight → compare the UTC spans

BEGIN;

SET LOCAL TIME ZONE 'UTC';
WITH settings(zone, month_start) AS (
    VALUES ('Asia/Ho_Chi_Minh', DATE '2024-03-01'),
           ('America/New_York', DATE '2024-03-01'),
           ('America/New_York', DATE '2024-11-01')
), bounds AS (
    SELECT zone, month_start,
           month_start::timestamp AT TIME ZONE zone AS start_at,
           (month_start + INTERVAL '1 month') AT TIME ZONE zone AS end_at
    FROM settings
)
SELECT zone, month_start::text,
       start_at AT TIME ZONE 'UTC' AS start_utc,
       end_at AT TIME ZONE 'UTC' AS end_utc,
       CAST(EXTRACT(EPOCH FROM (end_at - start_at)) / 3600 AS INTEGER) AS elapsed_hours
FROM bounds
ORDER BY month_start, zone;

SET LOCAL TIME ZONE 'Asia/Tokyo';
WITH settings(zone, month_start) AS (
    VALUES ('Asia/Ho_Chi_Minh', DATE '2024-03-01'),
           ('America/New_York', DATE '2024-03-01'),
           ('America/New_York', DATE '2024-11-01')
), bounds AS (
    SELECT zone, month_start,
           month_start::timestamp AT TIME ZONE zone AS start_at,
           (month_start + INTERVAL '1 month') AT TIME ZONE zone AS end_at
    FROM settings
)
SELECT zone, month_start::text,
       start_at AT TIME ZONE 'UTC' AS start_utc,
       end_at AT TIME ZONE 'UTC' AS end_utc,
       CAST(EXTRACT(EPOCH FROM (end_at - start_at)) / 3600 AS INTEGER) AS elapsed_hours
FROM bounds
ORDER BY month_start, zone;

ROLLBACK;
