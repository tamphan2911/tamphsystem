-- Kết quả so sánh chưa xác định không qua WHERE. Nêu rõ hai trường hợp lấy dòng và áp dụng điều kiện trạng thái cho cả hai.
-- Sửa truy vấn để lấy cả dòng chưa có số tiền nhưng vẫn loại các giao dịch chưa ghi sổ.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id FROM p WHERE status = 'posted' AND amount >= 40 ORDER BY id;
