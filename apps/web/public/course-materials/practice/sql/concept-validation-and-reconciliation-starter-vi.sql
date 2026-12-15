-- Kiểm tra toàn bộ số tiền trước khi ép kiểu. Ví dụ nhận chuỗi số không âm có tối đa hai chữ số thập phân, rồi tính riêng các dòng hợp lệ, cần rà soát và bị loại.
-- Trả một dòng gồm tổng số dòng nguồn, số giá trị hợp lệ và số giá trị thiếu. Dùng PostgreSQL để chạy biểu thức chính quy.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH s(id, a) AS (VALUES (1,'20.50'),(2,'bad'),(3,NULL),(4,'0.00'))
SELECT id, CASE WHEN a ~ '^[0-9]+([.][0-9]{1,2})?$' THEN a::numeric END FROM s ORDER BY id;
