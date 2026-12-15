-- Dữ liệu mẫu là các ô sau khi CSV được đọc đúng. Dấu phân cách nằm trong một trường có ngoặc kép không tạo cột mới. Giữ riêng SQL NULL và chuỗi rỗng để kiểm tra.
-- Thêm cột phân loại số tiền thành NULL, chuỗi rỗng và có dữ liệu. Không thay giá trị ô nguồn.
-- Mã 1 có một ô ghi chú và số tiền 0 có ghi nhận. Nếu chuỗi rỗng và NULL bị gộp ngoài dự kiến, kiểm tra CSV gốc và các tùy chọn COPY.
WITH s(id, memo, amount_text) AS (VALUES (1,'fee, gross','0'),(2,'', ''),(3,'late',NULL))
SELECT id, CASE WHEN amount_text IS NULL THEN 'missing' WHEN amount_text = '' THEN 'blank' ELSE 'present' END FROM s ORDER BY id;
