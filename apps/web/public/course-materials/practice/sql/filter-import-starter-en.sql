-- 1. Open a separate practice database. Create a temporary staging table.

BEGIN;

CREATE TEMP TABLE batch_raw (
    line_no INT PRIMARY KEY NOT NULL,
    payment_code TEXT,
    amount_text TEXT,
    note TEXT
);

-- 2. Insert the visible sample. To try CSV import instead, use the psql command in the staging lesson.

INSERT INTO batch_raw VALUES
    (1, '0007', ' 0 ', 'manual, checked'),
    (2, '0042', NULL, NULL),
    (3, '0043', '', ''),
    (4, '0048', '250000', 'standard'),
    (5, '48', '250000', NULL),
    (6, '0099', '12x', NULL),
    (7, '0075', NULL, NULL),
    (8, '0075', '3200', NULL);

-- 3. Replace this SELECT with your classification query; keep one row per source record.

SELECT line_no, payment_code,
       NULL AS amount_vnd, 'unclassified' AS decision
FROM batch_raw
ORDER BY line_no;

-- 4. Verify the result. Eight source rows equal four accepted plus four rejected.

-- 1,0007,0,accept_recorded

-- 2,0042,?,accept_missing

-- 3,0043,?,accept_missing

-- 4,0048,250000,accept_recorded

-- 5,48,?,reject_code

-- 6,0099,?,reject_amount

-- 7,0075,?,reject_duplicate

-- 8,0075,?,reject_duplicate

ROLLBACK;
