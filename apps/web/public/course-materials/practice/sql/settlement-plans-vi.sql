-- 1. Mở cơ sở dữ liệu PostgreSQL thực hành riêng. Chạy lần lượt từng khối và đọc kết quả trước khi sang khối kế tiếp.

BEGIN;

CREATE TEMP TABLE settlement_entries (
    entry_id INT PRIMARY KEY NOT NULL,
    branch_code TEXT NOT NULL,
    posted_on DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);

INSERT INTO settlement_entries
SELECT n, 'B' || LPAD((n % 50)::text, 2, '0'),
       DATE '2024-01-01' + (n / 50) % 120,
       CASE WHEN (n / 6000) % 5 = 0 THEN 'pending' ELSE 'posted' END,
       CASE WHEN (n / 6000) % 4 = 0 THEN NULL ELSE (n / 6000) * 1000 END
FROM generate_series(0, 119999) AS g(n);

CREATE TEMP VIEW daily_settlement AS
SELECT branch_code, posted_on, COUNT(*) AS posted_count,
       COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted'
GROUP BY branch_code, posted_on;

ANALYZE settlement_entries;

-- 2. Đọc báo cáo của một chi nhánh trong một ngày, rồi xem kế hoạch khi chưa có chỉ mục theo chi nhánh và ngày.
-- Kết quả dự kiến: B07, 2024-01-10, 16 dòng đã ghi sổ, 12 dòng có số tiền, tổng đã biết 120000 đồng.

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

EXPLAIN (ANALYZE, BUFFERS)
SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

-- 3. Tạo chỉ mục, cập nhật thống kê phục vụ lập kế hoạch, rồi xem lại cùng báo cáo và kế hoạch.

CREATE INDEX settlement_branch_day_idx
ON settlement_entries (branch_code, posted_on);

ANALYZE settlement_entries;

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

EXPLAIN (ANALYZE, BUFFERS)
SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';

-- 4. Kiểm tra biểu thức biến đổi ngày có trả cùng báo cáo không. So sánh điều kiện dùng chỉ mục theo ngày và chi nhánh, không kết luận từ một lần đo thời gian.

SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10';

WITH direct_report AS (
    SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11'
), wrapped_report AS (
    SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10'
), differences AS (
    (SELECT * FROM direct_report EXCEPT ALL SELECT * FROM wrapped_report)
    UNION ALL
    (SELECT * FROM wrapped_report EXCEPT ALL SELECT * FROM direct_report)
)
SELECT COUNT(*) AS differing_rows FROM differences;

EXPLAIN (ANALYZE, BUFFERS)
SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10';

-- 5. Xem kế hoạch của truy vấn lấy phần lớn dữ liệu. Kết quả phải đếm được 96000 dòng đã ghi sổ. Kế hoạch có thể khác; hãy giải thích vì sao quét tuần tự là hợp lý.

SELECT COUNT(*) AS posted_count, SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted';

EXPLAIN (ANALYZE, BUFFERS)
SELECT COUNT(*) AS posted_count, SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted';

-- 6. Hủy mọi đối tượng đã tạo trong bài thực hành ở cùng phiên.

ROLLBACK;
