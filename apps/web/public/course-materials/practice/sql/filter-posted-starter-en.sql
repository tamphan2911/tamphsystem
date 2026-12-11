-- 1. Create and populate a temporary table. Run in a separate practice database.

BEGIN;

CREATE TEMP TABLE payments (
    payment_id INT PRIMARY KEY NOT NULL,
    branch TEXT NOT NULL,
    status TEXT NOT NULL,
    amount_kvnd INTEGER
);

INSERT INTO payments VALUES
    (42, 'HN', 'posted', 900),
    (15, 'DN', 'posted', NULL),
    (31, 'HN', 'posted', 500),
    (7, 'HCM', 'pending', 1200),
    (19, 'HCM', 'posted', 480),
    (11, 'DN', 'posted', 900),
    (5, 'HN', 'void', NULL);

-- 2. Edit this SELECT to match the review criteria and output order.

SELECT payment_id, branch, amount_kvnd
FROM payments
ORDER BY payment_id;

-- 3. Check the expected result. The final ROLLBACK removes the temporary data.

-- 11,DN,900

-- 42,HN,900

-- 31,HN,500

-- 15,DN,?

-- A ? in Learn corresponds to a NULL cell in pgAdmin.

ROLLBACK;
