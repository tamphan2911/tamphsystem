-- 1. Start in a separate PostgreSQL practice database and load the sample.

BEGIN;

CREATE TEMP TABLE settlement_entries (
    entry_id INT PRIMARY KEY NOT NULL,
    branch_code TEXT NOT NULL,
    posted_on DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);

INSERT INTO settlement_entries VALUES
    (1, 'B01', '2024-06-03', 'posted', 73000),
    (2, 'B01', '2024-06-03', 'posted', NULL),
    (3, 'B01', '2024-06-03', 'pending', 50000),
    (4, 'B01', '2024-06-04', 'posted', 0),
    (5, 'B02', '2024-06-03', 'void', 20000),
    (6, 'B02', '2024-06-04', 'posted', NULL);

-- 2. Create and read the verified report view.

CREATE TEMP VIEW daily_settlement AS
SELECT branch_code, posted_on, COUNT(*) AS posted_count,
       COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted'
GROUP BY branch_code, posted_on;

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
ORDER BY branch_code, posted_on;

-- 3. Insert two new rows and read the same view again.

INSERT INTO settlement_entries VALUES
    (7, 'B01', '2024-06-03', 'posted', 73000),
    (8, 'B02', '2024-06-03', 'posted', 120000);

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
ORDER BY branch_code, posted_on;

-- 4. Undo the practice setup in the same session.

ROLLBACK;
