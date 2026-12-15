-- Lọc tập dòng đủ điều kiện rồi sắp xếp; thêm khóa duy nhất trước khi lấy N dòng đầu. Mẫu thứ hai kiểm tra dòng nào được giữ khi đồng hạng đúng tại ngưỡng.
-- Vẫn xét các giao dịch đã ghi sổ có số tiền, nhưng chỉ lấy một dòng và ưu tiên mã lớn hơn khi cùng số tiền.
-- Mã 5 đứng trước mã 2 khi cùng số tiền. Thay đổi dòng được lấy là chủ ý, không phải do loại trùng.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id,amount FROM p WHERE status='posted' AND amount IS NOT NULL ORDER BY amount DESC,id DESC LIMIT 1;
