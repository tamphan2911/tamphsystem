-- Kiểm chứng tập dòng báo cáo đối chiếu với tập dòng nguồn thế nào. Đếm khóa riêng có thể phát hiện báo cáo bỏ khóa thiếu một phía dù tổng số nhìn có vẻ hợp lý.
-- Trả hai số đếm từ từng nguồn và số khóa phân biệt phải có trong báo cáo bàn giao.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT (SELECT count(*) FROM l),(SELECT count(*) FROM s);
