-- 1. Open a separate PostgreSQL practice database. Run each numbered block in order; read each result before moving on.

BEGIN;

CREATE TEMP TABLE settlement_entries (
    entry_id INT PRIMARY KEY NOT NULL,
    branch_code TEXT NOT NULL,
    posted_on DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);

INSERT INTO settlement_entries
SELECT n, 'B' || LPAD((n % 50)::text, 2, '0'),
       DATE '2024-01-01' + (n / 50) % 120,
       CASE WHEN (n / 6000) % 5 = 0 THEN 'pending' ELSE 'posted' END,
       CASE WHEN (n / 6000) % 4 = 0 THEN NULL ELSE (n / 6000) * 1000 END
FROM generate_series(0, 119999) AS g(n);

CREATE TEMP VIEW daily_settlement AS
SELECT branch_code, posted_on, COUNT(*) AS posted_count,
       COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted'
GROUP BY branch_code, posted_on;

ANALYZE settlement_entries;

-- 2. Read the report for one branch and day, then inspect its plan without a branch/date index.
-- Expected report: B07, 2024-01-10, 16 posted, 12 known amounts, 120000 VND known total.

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

EXPLAIN (ANALYZE, BUFFERS)
SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

-- 3. Add the index, update planner statistics, and repeat the same report and plan.

CREATE INDEX settlement_branch_day_idx
ON settlement_entries (branch_code, posted_on);

ANALYZE settlement_entries;

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

EXPLAIN (ANALYZE, BUFFERS)
SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

-- 4. Verify that the wrapped date expression returns the same report. Compare only the date/branch index conditions, not one noisy timing value.

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10';

WITH direct_report AS (
    SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11'
), wrapped_report AS (
    SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10'
), differences AS (
    (SELECT * FROM direct_report EXCEPT ALL SELECT * FROM wrapped_report)
    UNION ALL
    (SELECT * FROM wrapped_report EXCEPT ALL SELECT * FROM direct_report)
)
SELECT COUNT(*) AS differing_rows FROM differences;

EXPLAIN (ANALYZE, BUFFERS)
SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10';

-- 5. Inspect the plan for a broad scan. It should count 96000 posted entries. Plans can vary; explain why a sequential scan is reasonable for this query.

SELECT COUNT(*) AS posted_count, SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted';

EXPLAIN (ANALYZE, BUFFERS)
SELECT COUNT(*) AS posted_count, SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted';

-- 6. Remove all objects created by this exercise in the same session.

ROLLBACK;
