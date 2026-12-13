-- Chạy trong PostgreSQL thực hành, trong cùng một cửa sổ kết nối.

-- Đọc bút toán đã sắp xếp → tính cửa sổ theo dòng, ngày và tài khoản → so với gom nhóm

BEGIN;

WITH entries(account_code, booked_on, entry_id, change_vnd) AS (
    VALUES ('A', DATE '2024-03-01', 10, 100000),
           ('A', DATE '2024-03-01', 12, -25000),
           ('A', DATE '2024-03-02', 20, 40000),
           ('B', DATE '2024-03-01', 21, NULL),
           ('B', DATE '2024-03-02', 26, 0)
)
SELECT account_code, entry_id, change_vnd,
       SUM(change_vnd) OVER (PARTITION BY account_code) AS account_total,
       SUM(change_vnd) OVER (PARTITION BY account_code ORDER BY booked_on) AS through_date,
       SUM(change_vnd) OVER (
          PARTITION BY account_code ORDER BY booked_on, entry_id
          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS through_entry
FROM entries
ORDER BY account_code, booked_on, entry_id;

WITH entries(account_code, booked_on, entry_id, change_vnd) AS (
    VALUES ('A', DATE '2024-03-01', 10, 100000),
           ('A', DATE '2024-03-01', 12, -25000),
           ('A', DATE '2024-03-02', 20, 40000),
           ('B', DATE '2024-03-01', 21, NULL),
           ('B', DATE '2024-03-02', 26, 0)
)
SELECT account_code, SUM(change_vnd) AS account_total
FROM entries
GROUP BY account_code
ORDER BY account_code;

ROLLBACK;
