-- Tỷ lệ có dữ liệu chung dùng số dòng đủ điều kiện của từng nhóm làm trọng số. Trung bình các tỷ lệ nhóm lại cho mỗi nhóm trọng số như nhau.
-- Trả tổng số đã biết, tổng số đủ điều kiện và tỷ lệ chung làm tròn hai chữ số. So với trung bình đơn giản của các tỷ lệ nhóm.
-- 9/12 là 75%; trung bình không trọng số của hai nhóm là 45%. Nếu không có dòng đủ điều kiện thì tỷ lệ không xác định, không phải 0%.
WITH g(branch, known, eligible) AS (VALUES ('A',9,10),('B',0,2))
SELECT sum(known),sum(eligible),ROUND(100.0*sum(known)/NULLIF(sum(eligible),0),2) FROM g;
