-- CHECK không âm và NOT NULL kiểm tra hai điều khác nhau. Xem trạng thái điều kiện trước: CHECK từ chối sai nhưng không từ chối chưa xác định.
-- Sửa truy vấn để thấy dòng nào qua quy tắc yêu cầu vừa không âm vừa có số tiền.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH s(id, amount) AS (VALUES (1,-4),(2,0),(3,NULL))
SELECT id, CASE WHEN amount >= 0 THEN 'true' WHEN amount < 0 THEN 'false' ELSE 'unknown' END FROM s ORDER BY id;
