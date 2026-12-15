-- Khóa khớp và số tiền khớp là hai kiểm tra riêng. Nếu khóa chỉ có một phía, phân loại phần thiếu bằng chứng trước khi tính chênh lệch.
-- Trả một trạng thái cho mỗi khóa trong mẫu: khớp, chỉ có sổ nội bộ hoặc chỉ có sao kê.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT k,l.amount,s.amount FROM keys LEFT JOIN l USING(k) LEFT JOIN s USING(k) ORDER BY k;
