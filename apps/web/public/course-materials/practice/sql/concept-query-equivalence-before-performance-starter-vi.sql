-- Tổng hai báo cáo có thể giống dù từng dòng khác nhau. Kiểm tra chênh lệch tập dòng theo hai chiều trước khi so kế hoạch thực thi.
-- Đảo chiều phép hiệu để lấy mã chỉ có trong cách lọc bao gồm giá trị thiếu. Giải thích vì sao kiểm tra một chiều ban đầu không trả mã nào.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL))
SELECT id FROM e WHERE amount>=0 EXCEPT SELECT id FROM e WHERE amount>=0 OR amount IS NULL;
