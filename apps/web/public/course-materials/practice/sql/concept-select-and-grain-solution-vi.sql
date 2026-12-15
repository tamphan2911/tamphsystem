-- Giữ mã giao dịch trong danh sách cột để còn đối chiếu được các dòng nguồn có cùng số tiền.
-- Chạy truy vấn, rồi chỉ giữ các dòng đã biết số tiền và có số tiền dương; vẫn giữ riêng từng giao dịch. Hai mã nào có cùng số tiền?
-- Mã 2 và 5 đều có số tiền 40. Số không và số tiền chưa biết đều không qua điều kiện `amount > 0`.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id, amount FROM p WHERE status = 'posted' AND amount > 0 ORDER BY id;
