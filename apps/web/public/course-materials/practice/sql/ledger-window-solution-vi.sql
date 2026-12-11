-- 1. Tạo sổ giao dịch tạm trong cơ sở dữ liệu PostgreSQL thực hành riêng.

BEGIN;

CREATE TEMP TABLE ledger_entries (
    entry_id INT PRIMARY KEY NOT NULL,
    account_code TEXT NOT NULL,
    booked_on DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    change_vnd INT,
    needs_review INT NOT NULL CHECK (needs_review IN (0, 1))
);

-- 2. Nạp dữ liệu mẫu. Trong bài này, các bút toán cùng ngày được xếp theo mã.

INSERT INTO ledger_entries VALUES
    (31, 'A', '2024-03-01', 'posted', NULL, 1),
    (50, 'A', '2024-03-02', 'posted', -60000, 1),
    (14, 'A', '2024-03-01', 'posted', 200000, 0),
    (20, 'A', '2024-03-01', 'pending', 500000, 1),
    (63, 'A', '2024-03-02', 'posted', 0, 0),
    (52, 'A', '2024-03-03', 'posted', 40000, 1),
    (29, 'B', '2024-03-01', 'posted', NULL, 1),
    (48, 'B', '2024-03-02', 'posted', 0, 1),
    (41, 'B', '2024-03-01', 'void', 90000, 1),
    (70, 'B', '2024-03-03', 'posted', 9000, 0);

-- 3. Tính trên lịch sử đã ghi sổ trước, rồi chỉ hiển thị dòng có cờ rà soát.

WITH posted AS (
    SELECT account_code, entry_id, booked_on, change_vnd, needs_review
    FROM ledger_entries
    WHERE status = 'posted'
), measured AS (
    SELECT account_code, entry_id, booked_on, needs_review,
           LAG(entry_id) OVER sequence AS previous_posted_id,
           SUM(change_vnd) OVER history AS known_change_vnd,
           COUNT(*) OVER history - COUNT(change_vnd) OVER history AS missing_count
    FROM posted
    WINDOW sequence AS (PARTITION BY account_code ORDER BY booked_on, entry_id),
           history AS (sequence ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
)
SELECT account_code, entry_id, previous_posted_id, known_change_vnd, missing_count
FROM measured
WHERE needs_review = 1
ORDER BY account_code, booked_on, entry_id;

-- 4. Đối chiếu năm dòng. Learn in ? cho NULL.

-- A,31,14,200000,1

-- A,50,31,140000,1

-- A,52,63,180000,1

-- B,29,?,?,1

-- B,48,29,0,1

ROLLBACK;
