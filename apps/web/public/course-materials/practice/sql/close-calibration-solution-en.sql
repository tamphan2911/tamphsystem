-- 1. Open a separate PostgreSQL practice database and use one Query Tool tab.

BEGIN;

CREATE TEMP TABLE close_branches (
    region TEXT NOT NULL, branch_code TEXT NOT NULL,
    PRIMARY KEY (region, branch_code)
);

CREATE TEMP TABLE close_ledger (
    entry_id INTEGER PRIMARY KEY, region TEXT NOT NULL, branch_code TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    posted_at TIMESTAMPTZ, amount_vnd INTEGER CHECK (amount_vnd >= 0),
    FOREIGN KEY (region, branch_code) REFERENCES close_branches
);

CREATE TEMP TABLE close_bank (
    region TEXT NOT NULL, branch_code TEXT NOT NULL, settled_on DATE NOT NULL,
    payment_count INTEGER NOT NULL CHECK (payment_count > 0),
    total_vnd BIGINT NOT NULL CHECK (total_vnd >= 0),
    PRIMARY KEY (region, branch_code, settled_on),
    FOREIGN KEY (region, branch_code) REFERENCES close_branches
);

INSERT INTO close_branches VALUES
    ('N', '01'),
    ('S', '01');

INSERT INTO close_ledger VALUES
    (1, 'N', '01', 'posted', '2024-01-31T17:00:00Z', 0),
    (2, 'N', '01', 'posted', '2024-02-02T10:00:00Z', NULL),
    (3, 'S', '01', 'posted', '2024-02-01T10:00:00Z', 50000),
    (4, 'S', '01', 'posted', NULL, 20000),
    (5, 'S', '01', 'pending', '2024-02-01T10:00:00Z', 70000),
    (6, 'N', '01', 'posted', '2024-02-29T17:00:00Z', 5000);

INSERT INTO close_bank VALUES
    ('N', '01', '2024-02-01', 1, 0),
    ('N', '01', '2024-02-03', 1, 12000),
    ('S', '01', '2024-02-01', 1, 51000);

CREATE TEMP VIEW close_period AS
SELECT DATE '2024-02-01' AS first_day, DATE '2024-03-01' AS next_day,
       TIMESTAMP '2024-02-01 00:00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh' AS start_at,
       TIMESTAMP '2024-03-01 00:00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh' AS end_at;

-- 2. Verify source keys and inspect the February boundaries. The report uses Ho Chi Minh City time.

SELECT * FROM close_period;

-- 3. Summarize each source before matching on region, branch, and day.

CREATE TEMP VIEW close_report AS
WITH ledger_days AS (
    SELECT l.region, l.branch_code,
           (l.posted_at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date AS business_day,
           COUNT(*) AS ledger_rows, COUNT(l.amount_vnd) AS known_rows,
           SUM(l.amount_vnd) AS ledger_vnd
    FROM close_ledger l CROSS JOIN close_period p
    WHERE l.status = 'posted' AND l.posted_at >= p.start_at AND l.posted_at < p.end_at
    GROUP BY l.region, l.branch_code, business_day
), bank_days AS (
    SELECT b.region, b.branch_code, b.settled_on AS business_day,
           b.payment_count AS bank_rows, b.total_vnd AS bank_vnd
    FROM close_bank b CROSS JOIN close_period p
    WHERE b.settled_on >= p.first_day AND b.settled_on < p.next_day
)
SELECT region, branch_code, business_day,
       l.ledger_rows, l.known_rows, l.ledger_vnd, b.bank_rows, b.bank_vnd,
       CASE WHEN l.ledger_rows IS NULL THEN 'bank_only'
            WHEN b.bank_rows IS NULL THEN 'ledger_only'
            WHEN l.known_rows < l.ledger_rows THEN 'incomplete_amounts'
            WHEN l.ledger_rows <> b.bank_rows OR l.ledger_vnd <> b.bank_vnd THEN 'mismatch'
            ELSE 'matched' END AS result,
       CASE WHEN b.bank_rows IS NOT NULL AND l.ledger_rows = l.known_rows
            THEN b.bank_vnd - l.ledger_vnd END AS difference_vnd
FROM ledger_days l FULL OUTER JOIN bank_days b USING (region, branch_code, business_day);

SELECT * FROM close_report ORDER BY region, branch_code, business_day;

-- 4. Reconcile the posted population and list missing posting times separately.

SELECT COUNT(*) FILTER (WHERE l.status = 'posted') AS total_posted,
       COUNT(*) FILTER (WHERE l.status = 'posted' AND l.posted_at >= p.start_at AND l.posted_at < p.end_at) AS in_period,
       COUNT(*) FILTER (WHERE l.status = 'posted' AND (l.posted_at < p.start_at OR l.posted_at >= p.end_at)) AS outside_period,
       COUNT(*) FILTER (WHERE l.status = 'posted' AND l.posted_at IS NULL) AS missing_time
FROM close_ledger l CROSS JOIN close_period p;

SELECT entry_id, region, branch_code
FROM close_ledger WHERE status = 'posted' AND posted_at IS NULL ORDER BY entry_id;

ROLLBACK;
