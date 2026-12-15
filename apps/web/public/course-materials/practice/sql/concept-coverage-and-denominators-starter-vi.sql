-- Tỷ lệ có dữ liệu chung dùng số dòng đủ điều kiện của từng nhóm làm trọng số. Trung bình các tỷ lệ nhóm lại cho mỗi nhóm trọng số như nhau.
-- Trả tổng số đã biết, tổng số đủ điều kiện và tỷ lệ chung làm tròn hai chữ số. So với trung bình đơn giản của các tỷ lệ nhóm.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH g(branch, known, eligible) AS (VALUES ('A',9,10),('B',0,2))
SELECT branch,100*known/eligible FROM g ORDER BY branch;
