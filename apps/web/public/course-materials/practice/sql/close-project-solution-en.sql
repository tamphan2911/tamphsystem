-- Reference solution. Run in a separate practice database.
-- Compare period and source counts, then verify a saved change.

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
    ('N', '03'),
    ('S', '01'),
    ('S', '02'),
    ('C', '05');

INSERT INTO close_ledger VALUES
    (112, 'N', '01', 'posted', '2024-02-01T01:00:00Z', 50000),
    (104, 'N', '01', 'posted', '2024-01-31T17:00:00Z', 50000),
    (103, 'N', '01', 'posted', '2024-01-31T16:59:59.999999Z', 26000),
    (115, 'N', '01', 'pending', '2024-02-01T09:30:00Z', 25000),
    (130, 'N', '03', 'posted', '2024-02-12T13:00:00Z', 130000),
    (131, 'N', '03', 'posted', '2024-02-12T16:00:00Z', NULL),
    (132, 'N', '03', 'void', '2024-02-12T16:00:00Z', 1000),
    (140, 'N', '03', 'posted', NULL, 70000),
    (150, 'S', '01', 'posted', '2024-02-01T03:00:00Z', 90000),
    (151, 'S', '01', 'posted', '2024-02-01T08:00:00Z', 20000),
    (153, 'S', '01', 'posted', '2024-02-29T16:59:59.999999Z', 0),
    (154, 'S', '01', 'posted', '2024-02-29T17:00:00Z', 100000),
    (155, 'S', '01', 'pending', NULL, 15000),
    (160, 'S', '02', 'posted', '2024-02-25T12:00:00Z', NULL),
    (161, 'S', '02', 'posted', '2024-02-26T03:00:00Z', 22000),
    (170, 'C', '05', 'posted', '2024-02-14T14:00:00Z', 40000),
    (171, 'C', '05', 'posted', '2024-02-14T15:00:00Z', 60000);

INSERT INTO close_bank VALUES
    ('N', '01', '2024-01-31', 1, 26000),
    ('N', '01', '2024-02-01', 2, 100000),
    ('N', '03', '2024-02-12', 2, 160000),
    ('S', '01', '2024-02-01', 2, 114000),
    ('S', '01', '2024-02-29', 1, 0),
    ('S', '01', '2024-03-01', 1, 100000),
    ('S', '02', '2024-02-25', 1, 25000),
    ('S', '02', '2024-02-28', 1, 18000),
    ('C', '05', '2024-02-14', 1, 100000),
    ('C', '05', '2024-02-21', 1, 30000);

CREATE TEMP VIEW close_period AS
SELECT DATE '2024-02-01' AS first_day, DATE '2024-03-01' AS next_day,
       TIMESTAMP '2024-02-01 00:00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh' AS start_at,
       TIMESTAMP '2024-03-01 00:00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh' AS end_at;

-- 2. Verify source keys and inspect the February boundaries. The report uses Ho Chi Minh City time.

SELECT * FROM close_period;

-- 3. Replace the empty view with the report query required in the lesson.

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

-- Verify the report against independently counted source rows.
DO $verify$
BEGIN
    IF (SELECT count(*) FROM close_report) <> 9
       OR (SELECT sum(ledger_rows) FROM close_report) IS DISTINCT FROM (
           SELECT count(*) FROM close_ledger l CROSS JOIN close_period p
           WHERE l.status = 'posted' AND l.posted_at >= p.start_at AND l.posted_at < p.end_at
       )
       OR (SELECT count(bank_rows) FROM close_report) <> (
           SELECT count(*) FROM close_bank b CROSS JOIN close_period p
           WHERE b.settled_on >= p.first_day AND b.settled_on < p.next_day
       )
       OR NOT EXISTS (SELECT FROM close_report WHERE region = 'C' AND branch_code = '05'
                      AND business_day = DATE '2024-02-14' AND result = 'mismatch' AND difference_vnd = 0)
    THEN RAISE EXCEPTION 'Coverage or count-only mismatch did not reconcile'; END IF;
END $verify$;

CREATE TEMP TABLE original_close_report AS TABLE close_report;
SAVEPOINT changed_entry;
UPDATE close_ledger SET amount_vnd = amount_vnd + 1000 WHERE entry_id = 104;
SELECT * FROM close_report
WHERE region = 'N' AND branch_code = '01' AND business_day = DATE '2024-02-01';
DO $change$
BEGIN
    IF NOT EXISTS (SELECT FROM close_report WHERE region = 'N' AND branch_code = '01'
                   AND business_day = DATE '2024-02-01' AND result = 'mismatch' AND difference_vnd = -1000)
       OR (SELECT count(*) FROM (TABLE close_report EXCEPT TABLE original_close_report) changed) <> 1
    THEN RAISE EXCEPTION 'The checked change should affect one key'; END IF;
END $change$;
ROLLBACK TO SAVEPOINT changed_entry;
DO $restore$
BEGIN
    IF EXISTS (TABLE close_report EXCEPT TABLE original_close_report)
       OR EXISTS (TABLE original_close_report EXCEPT TABLE close_report)
    THEN RAISE EXCEPTION 'Rollback did not restore the original report'; END IF;
END $restore$;
ROLLBACK;
