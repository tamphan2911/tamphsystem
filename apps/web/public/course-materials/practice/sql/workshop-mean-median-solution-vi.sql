-- Chạy trong PostgreSQL thực hành, trong cùng một cửa sổ kết nối.

-- Nhóm cùng các khoản thanh toán → đếm số tiền ghi nhận → so độ nhạy của thống kê

BEGIN;

WITH readings(batch, amount_vnd) AS (
    VALUES ('before', 100000), ('before', 140000), ('before', 160000),
           ('before', 200000), ('before', NULL),
           ('after', 100000), ('after', 140000), ('after', 160000),
           ('after', 1200000), ('after', NULL)
)
SELECT batch, COUNT(*) AS payment_count, COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd, ROUND(AVG(amount_vnd), 0) AS mean_vnd,
       percentile_cont(0.5) WITHIN GROUP (ORDER BY amount_vnd) AS median_vnd
FROM readings
GROUP BY batch
ORDER BY CASE batch WHEN 'before' THEN 1 ELSE 2 END;

WITH readings(batch, amount_vnd) AS (
    VALUES ('before', 100000), ('before', 140000), ('before', 160000),
           ('before', 200000), ('before', 0),
           ('after', 100000), ('after', 140000), ('after', 160000),
           ('after', 1200000), ('after', 0)
)
SELECT batch, COUNT(*) AS payment_count, COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd, ROUND(AVG(amount_vnd), 0) AS mean_vnd,
       percentile_cont(0.5) WITHIN GROUP (ORDER BY amount_vnd) AS median_vnd
FROM readings
GROUP BY batch
ORDER BY CASE batch WHEN 'before' THEN 1 ELSE 2 END;

ROLLBACK;
