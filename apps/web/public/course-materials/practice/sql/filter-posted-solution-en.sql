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

-- 2. Keep the posted condition outside the parentheses so it applies to both branches.

SELECT payment_id, branch, amount_kvnd
FROM payments
WHERE status = 'posted'
  AND (amount_kvnd >= 500 OR amount_kvnd IS NULL)
ORDER BY amount_kvnd DESC NULLS LAST, payment_id ASC;

-- 3. Check the expected result. The final ROLLBACK removes the temporary data.

-- 11,DN,900

-- 42,HN,900

-- 31,HN,500

-- 15,DN,?

-- A ? in Learn corresponds to a NULL cell in pgAdmin.

ROLLBACK;
