-- 1. Work in a separate PostgreSQL practice database.

BEGIN;

CREATE TEMP TABLE quality_payments (
    payment_id INT PRIMARY KEY NOT NULL,
    region TEXT NOT NULL,
    channel TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);

-- 2. Load the visible sample. NULL and a recorded zero mean different things.

INSERT INTO quality_payments VALUES
    (1, 'N', 'card', 'posted', 240000),
    (2, 'N', 'card', 'posted', 240000),
    (3, 'N', 'card', 'posted', NULL),
    (4, 'N', 'card', 'pending', 500000),
    (5, 'N', 'wire', 'posted', 0),
    (6, 'N', 'wire', 'posted', 90000),
    (7, 'N', 'wire', 'posted', NULL),
    (8, 'N', 'wire', 'posted', 0),
    (9, 'S', 'card', 'posted', NULL),
    (10, 'S', 'card', 'posted', NULL),
    (11, 'S', 'card', 'posted', NULL),
    (12, 'S', 'wire', 'posted', 120000),
    (13, 'S', 'wire', 'posted', 60000),
    (14, 'S', 'wire', 'void', 30000);

-- 3. Filter rows, group by both keys, and report amount coverage.

SELECT region, channel, COUNT(*) AS posted_count,
       COUNT(amount_vnd) AS recorded_count,
       COUNT(CASE WHEN amount_vnd = 0 THEN 1 END) AS zero_count,
       SUM(amount_vnd) AS known_total_vnd,
       CAST(COUNT(amount_vnd) * 10000 / COUNT(*) AS INTEGER) AS coverage_bp
FROM quality_payments
WHERE status = 'posted'
GROUP BY region, channel
HAVING COUNT(*) >= 3
ORDER BY region, channel;

-- 4. Compare the three rows. Learn prints ? for NULL.

-- N,card,3,2,0,480000,6666

-- N,wire,4,3,2,90000,7500

-- S,card,3,0,0,?,0

ROLLBACK;
