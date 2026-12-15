-- Kiểm chứng tập dòng báo cáo đối chiếu với tập dòng nguồn thế nào. Đếm khóa riêng có thể phát hiện báo cáo bỏ khóa thiếu một phía dù tổng số nhìn có vẻ hợp lý.
-- Trả hai số đếm từ từng nguồn và số khóa phân biệt phải có trong báo cáo bàn giao.
-- Mỗi bên có hai dòng nhưng báo cáo không chỉ có hai dòng. A xuất hiện cả hai bên, B và C mỗi khóa chỉ có một bên, nên phải giữ ba khóa.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT (SELECT count(*) FROM l),(SELECT count(*) FROM s),(SELECT count(*) FROM keys);
