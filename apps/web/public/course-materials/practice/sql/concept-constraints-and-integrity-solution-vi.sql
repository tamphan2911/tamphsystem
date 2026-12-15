-- CHECK không âm và NOT NULL kiểm tra hai điều khác nhau. Xem trạng thái điều kiện trước: CHECK từ chối sai nhưng không từ chối chưa xác định.
-- Sửa truy vấn để thấy dòng nào qua quy tắc yêu cầu vừa không âm vừa có số tiền.
-- Chỉ dòng có số tiền bằng 0 đạt cả hai điều kiện. Trên bảng thật, khai báo riêng CHECK và NOT NULL; buổi thực hành kiểm thử ràng buộc thật.
WITH s(id, amount) AS (VALUES (1,-4),(2,0),(3,NULL))
SELECT id FROM s WHERE amount IS NOT NULL AND amount >= 0 ORDER BY id;
