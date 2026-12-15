-- Dữ liệu mẫu là các ô sau khi CSV được đọc đúng. Dấu phân cách nằm trong một trường có ngoặc kép không tạo cột mới. Giữ riêng SQL NULL và chuỗi rỗng để kiểm tra.
-- Thêm cột phân loại số tiền thành NULL, chuỗi rỗng và có dữ liệu. Không thay giá trị ô nguồn.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH s(id, memo, amount_text) AS (VALUES (1,'fee, gross','0'),(2,'', ''),(3,'late',NULL))
SELECT id, memo, amount_text FROM s ORDER BY id;
