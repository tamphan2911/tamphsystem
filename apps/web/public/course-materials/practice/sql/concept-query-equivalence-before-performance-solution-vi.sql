-- Tổng hai báo cáo có thể giống dù từng dòng khác nhau. Kiểm tra chênh lệch tập dòng theo hai chiều trước khi so kế hoạch thực thi.
-- Đảo chiều phép hiệu để lấy mã chỉ có trong cách lọc bao gồm giá trị thiếu. Giải thích vì sao kiểm tra một chiều ban đầu không trả mã nào.
-- Tập hẹp nằm trong tập rộng. Kiểm tra cả hai chiều; nếu số lần lặp có ý nghĩa, dùng phép so có tính số lần lặp như EXCEPT ALL trên PostgreSQL.
WITH e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL))
SELECT id FROM e WHERE amount>=0 OR amount IS NULL EXCEPT SELECT id FROM e WHERE amount>=0;
