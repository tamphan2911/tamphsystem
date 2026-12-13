-- Use a PostgreSQL practice database in one connection.

-- Read account and entry rows → test existence or join pairs → compare duplicates and NULL

BEGIN;

WITH accounts(code) AS (VALUES ('A'), ('B'), ('C')),
     entries(code, status) AS (VALUES ('A', 'posted'), ('A', 'posted'),
                                    ('B', 'pending'), (NULL, 'posted'))
SELECT a.code
FROM accounts AS a
WHERE EXISTS (SELECT 1 FROM entries AS e
              WHERE e.code = a.code AND e.status = 'posted')
ORDER BY a.code;

WITH accounts(code) AS (VALUES ('A'), ('B'), ('C')),
     entries(code, status) AS (VALUES ('A', 'posted'), ('A', 'posted'),
                                    ('B', 'pending'), (NULL, 'posted'))
SELECT a.code
FROM accounts AS a
JOIN entries AS e ON e.code = a.code AND e.status = 'posted'
ORDER BY a.code;

WITH accounts(code) AS (VALUES ('A'), ('B'), ('C')),
     entries(code, status) AS (VALUES ('A', 'posted'), ('A', 'posted'),
                                    ('B', 'pending'), (NULL, 'posted'))
SELECT a.code
FROM accounts AS a
WHERE NOT EXISTS (SELECT 1 FROM entries AS e
              WHERE e.code = a.code AND e.status = 'posted')
ORDER BY a.code;

WITH accounts(code) AS (VALUES ('A'), ('B'), ('C')),
     entries(code, status) AS (VALUES ('A', 'posted'), ('A', 'posted'),
                                    ('B', 'pending'), (NULL, 'posted'))
SELECT a.code FROM accounts a WHERE a.code NOT IN (SELECT e.code FROM entries e WHERE e.status = 'posted') ORDER BY a.code;

ROLLBACK;
