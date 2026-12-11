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

-- 3. Thay SELECT bằng truy vấn phân loại; giữ một dòng cho mỗi bản ghi nguồn.

SELECT line_no, payment_code,
       NULL AS amount_vnd, 'unclassified' AS decision
FROM batch_raw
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

ROLLBACK;
