-- 1. Tạo và nạp bảng tạm. Chạy trong cơ sở dữ liệu thực hành riêng.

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

-- 2. Đặt điều kiện đã ghi sổ ngoài ngoặc để áp dụng cho cả hai nhánh.

SELECT payment_id, branch, amount_kvnd
FROM payments
WHERE status = 'posted'
  AND (amount_kvnd >= 500 OR amount_kvnd IS NULL)
ORDER BY amount_kvnd DESC NULLS LAST, payment_id ASC;

-- 3. Đối chiếu kết quả. ROLLBACK ở cuối xóa bảng tạm và dữ liệu của bài.

-- 11,DN,900

-- 42,HN,900

-- 31,HN,500

-- 15,DN,?

-- Dấu ? trong Learn biểu thị một ô NULL trong pgAdmin.

ROLLBACK;
