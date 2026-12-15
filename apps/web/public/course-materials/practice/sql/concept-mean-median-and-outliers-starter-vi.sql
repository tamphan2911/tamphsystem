-- Dùng trung bình và trung vị trên cùng tập quan sát. Một giá trị lớn kéo số trung bình nhiều hơn kéo vị trí ở giữa.
-- Thêm trung vị và số khoản đã biết trong PostgreSQL. Giải thích vì sao kết quả không phải trung bình của cả bốn giao dịch.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(amount) AS (VALUES (10),(20),(90),(NULL))
SELECT ROUND(AVG(amount),2) FROM p;
