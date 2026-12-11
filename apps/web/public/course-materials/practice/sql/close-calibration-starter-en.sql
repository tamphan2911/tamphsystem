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

-- 3. Replace the empty view with the report query required in the lesson.

CREATE TEMP VIEW close_report AS
SELECT region, branch_code, settled_on AS business_day,
       NULL::bigint AS ledger_rows, NULL::bigint AS known_rows, NULL::bigint AS ledger_vnd,
       payment_count AS bank_rows, total_vnd AS bank_vnd,
       NULL::text AS result, NULL::bigint AS difference_vnd
FROM close_bank WHERE FALSE;

SELECT * FROM close_report ORDER BY region, branch_code, business_day;

-- 4. Write the independent coverage and missing-time queries below, before ROLLBACK.

ROLLBACK;
