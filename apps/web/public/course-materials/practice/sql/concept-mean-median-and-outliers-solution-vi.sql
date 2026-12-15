-- Dùng trung bình và trung vị trên cùng tập quan sát. Một giá trị lớn kéo số trung bình nhiều hơn kéo vị trí ở giữa.
-- Thêm trung vị và số khoản đã biết trong PostgreSQL. Giải thích vì sao kết quả không phải trung bình của cả bốn giao dịch.
-- Ba khoản đã biết có trung bình 40 và trung vị 20. Không thể tự mặc định khoản thứ tư là 0.
WITH p(amount) AS (VALUES (10),(20),(90),(NULL))
SELECT ROUND(AVG(amount),2),PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount),COUNT(amount) FROM p;
