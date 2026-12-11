-- 1. Tạo danh mục và bảng giao dịch tạm trong cơ sở dữ liệu thực hành riêng.

BEGIN;

CREATE TEMP TABLE branches (
    region TEXT NOT NULL,
    branch_code TEXT NOT NULL,
    branch_name TEXT NOT NULL,
    PRIMARY KEY (region, branch_code)
);

CREATE TEMP TABLE branch_payments (
    payment_id INT PRIMARY KEY NOT NULL,
    region TEXT NOT NULL,
    branch_code TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0),
    FOREIGN KEY (region, branch_code) REFERENCES branches (region, branch_code)
);

-- 2. Nạp dữ liệu mẫu. Mã chi nhánh có thể lặp giữa các vùng.

INSERT INTO branches VALUES
    ('S', '01', 'Harbor'),
    ('N', '02', 'Market'),
    ('N', '01', 'Bridge'),
    ('S', '02', 'Park'),
    ('S', '03', 'Depot');

INSERT INTO branch_payments VALUES
    (1, 'N', '01', 'posted', 120000),
    (2, 'N', '01', 'posted', NULL),
    (3, 'S', '01', 'posted', 76000),
    (4, 'S', '01', 'void', 10000),
    (5, 'N', '02', 'pending', 80000),
    (6, 'S', '02', 'posted', 0),
    (7, 'N', '01', 'posted', 120000);

-- 3. Nối theo khóa đầy đủ, lọc dòng đủ điều kiện trong ON, rồi gộp theo chi nhánh.

SELECT b.region, b.branch_code,
       COUNT(p.payment_id) AS posted_count,
       COUNT(p.amount_vnd) AS amounts_recorded,
       SUM(p.amount_vnd) AS known_total_vnd
FROM branches AS b
LEFT JOIN branch_payments AS p
  ON p.region = b.region
 AND p.branch_code = b.branch_code
 AND p.status = 'posted'
GROUP BY b.region, b.branch_code
ORDER BY b.region, b.branch_code;

-- 4. Đối chiếu năm dòng; trong Learn, ? biểu thị NULL.

-- N,01,3,2,240000

-- N,02,0,0,?

-- S,01,1,1,76000

-- S,02,1,1,0

-- S,03,0,0,?

ROLLBACK;
