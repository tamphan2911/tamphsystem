-- 1. Create the two month boundaries in a separate PostgreSQL practice database.

BEGIN;

CREATE TEMP TABLE period_bounds AS
SELECT report_month::timestamp AT TIME ZONE report_zone AS start_at,
       (report_month + INTERVAL '1 month') AT TIME ZONE report_zone AS end_at
FROM (VALUES (DATE '2024-02-01', 'Asia/Ho_Chi_Minh')) AS settings(report_month, report_zone);

-- 2. Load the visible fixture. Each timestamp with Z gives an explicit UTC instant.

CREATE TEMP TABLE month_payments (
    payment_id INT PRIMARY KEY NOT NULL,
    posted_at TIMESTAMPTZ,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);

INSERT INTO month_payments VALUES
    (30, '2024-01-31T16:59:59.999999Z', 'posted', 30000),
    (25, '2024-01-31T17:00:00.000000Z', 'posted', 60000),
    (7, '2024-01-31T17:00:00.000000Z', 'posted', NULL),
    (4, '2024-02-12T09:05:00.000000Z', 'posted', 120000),
    (8, '2024-02-29T16:59:59.999999Z', 'posted', 0),
    (12, '2024-02-29T17:00:00.000000Z', 'posted', 200000),
    (13, '2024-02-29T17:00:00.000001Z', 'posted', 300000),
    (15, '2024-02-15T05:30:00.000000Z', 'pending', 54000),
    (16, NULL, 'posted', 17000);

-- 3. Filter by the inclusive start, exclusive end and posted status.

SELECT p.payment_id, p.amount_vnd
FROM month_payments AS p
CROSS JOIN period_bounds AS b
WHERE p.status = 'posted'
  AND p.posted_at >= b.start_at
  AND p.posted_at < b.end_at
ORDER BY p.posted_at, p.payment_id;

-- Expected rows in ascending posting order. Learn prints ? for a missing amount.

-- 7,?

-- 25,60000

-- 4,120000

-- 8,0

ROLLBACK;
