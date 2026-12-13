-- Chạy trong PostgreSQL thực hành, trong cùng một cửa sổ kết nối.

-- Tạo bảng → thử từng ràng buộc → kiểm tra dòng nào được lưu

BEGIN;

CREATE TEMP TABLE branches (
    region TEXT NOT NULL, branch_code TEXT NOT NULL, branch_name TEXT NOT NULL,
    PRIMARY KEY (region, branch_code)
);
CREATE TEMP TABLE branch_payments (
    payment_id INT PRIMARY KEY NOT NULL, region TEXT NOT NULL, branch_code TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0),
    FOREIGN KEY (region, branch_code) REFERENCES branches (region, branch_code)
);
INSERT INTO branches VALUES ('N', '01', 'Bridge'), ('S', '01', 'Harbor');

DO $case$
BEGIN
    INSERT INTO branches VALUES ('N', '01', 'Second bridge');
    RAISE EXCEPTION 'The invalid row was not rejected';
EXCEPTION WHEN unique_violation THEN RAISE NOTICE 'unique_violation';
END $case$;

DO $case$
BEGIN
    INSERT INTO branch_payments VALUES (11, 'S', '09', 'posted', 5000);
    RAISE EXCEPTION 'The invalid row was not rejected';
EXCEPTION WHEN foreign_key_violation THEN RAISE NOTICE 'foreign_key_violation';
END $case$;

DO $case$
BEGIN
    INSERT INTO branch_payments VALUES (12, 'S', '01', 'posted', -1);
    RAISE EXCEPTION 'The invalid row was not rejected';
EXCEPTION WHEN check_violation THEN RAISE NOTICE 'check_violation';
END $case$;
INSERT INTO branch_payments VALUES (13, 'N', '01', 'posted', NULL);
SELECT payment_id, amount_vnd FROM branch_payments;

ROLLBACK;
