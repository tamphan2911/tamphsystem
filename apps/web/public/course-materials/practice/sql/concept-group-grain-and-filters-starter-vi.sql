-- WHERE chọn dòng đầu vào. HAVING chọn nhóm sau khi đã tính chỉ tiêu tổng hợp. Đưa điều kiện từ chỗ này sang chỗ kia sẽ đổi câu hỏi.
-- Chỉ giữ chi nhánh có ít nhất hai giao dịch đã ghi sổ. Giao dịch đã ghi sổ dù thiếu số tiền vẫn được đếm.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT branch,count(*) FROM p WHERE status='posted' GROUP BY branch ORDER BY branch;
