-- PARTITION BY xác định dòng nào thuộc cùng nhóm. Thêm thứ tự và phạm vi tính giúp tạo tổng lũy kế mà vẫn giữ từng dòng.
-- Tính tổng lũy kế các khoản đã biết theo ngày; trong cùng ngày xếp theo mã. Giữ đủ các dòng đầu ra.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))
SELECT id,SUM(amount) OVER (PARTITION BY account) FROM p ORDER BY id;
