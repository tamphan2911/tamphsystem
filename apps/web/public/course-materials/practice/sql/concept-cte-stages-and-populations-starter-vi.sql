-- Tính trên toàn bộ lịch sử tài khoản ở một bước rồi mới lọc dòng hiển thị. Cờ rà soát đánh dấu dòng cần xem, không nhất thiết xác định tập dòng dùng để tính.
-- Chỉ hiển thị dòng có cờ rà soát, vẫn giữ tổng lũy kế đã tính trên toàn bộ lịch sử.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))
SELECT id,SUM(amount) OVER (PARTITION BY account ORDER BY id ROWS UNBOUNDED PRECEDING) FROM p WHERE flagged ORDER BY id;
