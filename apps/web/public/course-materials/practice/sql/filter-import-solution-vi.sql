-- 1. Mở cơ sở dữ liệu thực hành riêng. Tạo bảng tạm để nạp dữ liệu.

BEGIN;

CREATE TEMP TABLE batch_raw (
    line_no INT PRIMARY KEY NOT NULL,
    payment_code TEXT,
    amount_text TEXT,
    note TEXT
);

-- 2. Nạp dữ liệu mẫu. Muốn nhập CSV thay cho INSERT, dùng lệnh psql trong bài về bảng tạm.

INSERT INTO batch_raw VALUES
    (1, '0007', ' 0 ', 'manual, checked'),
    (2, '0042', NULL, NULL),
    (3, '0043', '', ''),
    (4, '0048', '250000', 'standard'),
    (5, '48', '250000', NULL),
    (6, '0099', '12x', NULL),
    (7, '0075', NULL, NULL),
    (8, '0075', '3200', NULL);

-- 3. Gán quyết định trước khi ép kiểu để dữ liệu bị loại không đi vào phép đổi sang số nguyên.

WITH staged AS (
    SELECT line_no, payment_code,
           NULLIF(TRIM(amount_text), '') AS amount_clean,
           COUNT(*) OVER (PARTITION BY payment_code) AS code_count
    FROM batch_raw
), classified AS (
    SELECT *, CASE
        WHEN payment_code IS NULL OR LENGTH(payment_code) <> 4
             OR TRIM(payment_code, '0123456789') <> '' THEN 'reject_code'
        WHEN code_count > 1 THEN 'reject_duplicate'
        WHEN amount_clean IS NULL THEN 'accept_missing'
        WHEN LENGTH(amount_clean) > 9
             OR TRIM(amount_clean, '0123456789') <> '' THEN 'reject_amount'
        ELSE 'accept_recorded'
    END AS decision
    FROM staged
)
SELECT line_no, payment_code,
       CASE WHEN decision = 'accept_recorded'
            THEN CAST(amount_clean AS INTEGER) END AS amount_vnd,
       decision
FROM classified
ORDER BY line_no;

-- 4. Kiểm tra kết quả. Tám dòng nguồn bằng bốn dòng nhận cộng bốn dòng loại.

-- 1,0007,0,accept_recorded

-- 2,0042,?,accept_missing

-- 3,0043,?,accept_missing

-- 4,0048,250000,accept_recorded

-- 5,48,?,reject_code

-- 6,0099,?,reject_amount

-- 7,0075,?,reject_duplicate

-- 8,0075,?,reject_duplicate

-- 5. Đối chiếu cả lô: 8, 4, 4, 2, 2, 250000.

WITH audit AS (
WITH staged AS (
    SELECT line_no, payment_code,
           NULLIF(TRIM(amount_text), '') AS amount_clean,
           COUNT(*) OVER (PARTITION BY payment_code) AS code_count
    FROM batch_raw
), classified AS (
    SELECT *, CASE
        WHEN payment_code IS NULL OR LENGTH(payment_code) <> 4
             OR TRIM(payment_code, '0123456789') <> '' THEN 'reject_code'
        WHEN code_count > 1 THEN 'reject_duplicate'
        WHEN amount_clean IS NULL THEN 'accept_missing'
        WHEN LENGTH(amount_clean) > 9
             OR TRIM(amount_clean, '0123456789') <> '' THEN 'reject_amount'
        ELSE 'accept_recorded'
    END AS decision
    FROM staged
)
SELECT line_no, payment_code,
       CASE WHEN decision = 'accept_recorded'
            THEN CAST(amount_clean AS INTEGER) END AS amount_vnd,
       decision
FROM classified
ORDER BY line_no
)
SELECT COUNT(*) AS source_rows,
       COUNT(CASE WHEN decision IN ('accept_recorded', 'accept_missing')
                  THEN 1 END) AS accepted_rows,
       COUNT(CASE WHEN decision IN ('reject_code', 'reject_duplicate', 'reject_amount')
                  THEN 1 END) AS rejected_rows,
       COUNT(amount_vnd) AS recorded_amount_rows,
       COUNT(CASE WHEN decision = 'accept_missing' THEN 1 END)
           AS accepted_missing_rows,
       SUM(amount_vnd) AS recorded_total_vnd
FROM audit;

ROLLBACK;
