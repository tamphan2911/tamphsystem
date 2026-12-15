-- Tính trên toàn bộ lịch sử tài khoản ở một bước rồi mới lọc dòng hiển thị. Cờ rà soát đánh dấu dòng cần xem, không nhất thiết xác định tập dòng dùng để tính.
-- Chỉ hiển thị dòng có cờ rà soát, vẫn giữ tổng lũy kế đã tính trên toàn bộ lịch sử.
-- Khoản 40 ở dòng đầu tài khoản A vẫn được tính dù dòng không có cờ. Dòng thứ ba không đổi tổng các khoản đã biết, nhưng không thể kết luận khoản thiếu bằng 0.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true)),
measured AS (SELECT id, flagged, SUM(amount) OVER (PARTITION BY account ORDER BY id ROWS UNBOUNDED PRECEDING) AS known_total FROM p) SELECT id,known_total FROM measured WHERE flagged ORDER BY id;
