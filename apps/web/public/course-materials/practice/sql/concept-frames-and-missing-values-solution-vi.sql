-- RANGE theo ngày bao gồm các dòng có cùng ngày. SUM bỏ qua giá trị thiếu; cần đếm lũy kế số dòng thiếu để biết tổng đã đầy đủ chưa.
-- Thêm số đếm lũy kế các khoản chưa biết, dùng cùng phạm vi theo ngày với tổng.
-- Hai dòng cùng ngày có cùng tổng. Tới mã 13, số đếm cho biết vì sao 50 không còn là số dư đầy đủ.
WITH p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))
SELECT id,SUM(amount) OVER w,COUNT(*) OVER w - COUNT(amount) OVER w FROM p WINDOW w AS (PARTITION BY account ORDER BY day_no RANGE UNBOUNDED PRECEDING) ORDER BY id;
