-- Kiểm tra toàn bộ số tiền trước khi ép kiểu. Ví dụ nhận chuỗi số không âm có tối đa hai chữ số thập phân, rồi tính riêng các dòng hợp lệ, cần rà soát và bị loại.
-- Trả một dòng gồm tổng số dòng nguồn, số giá trị hợp lệ và số giá trị thiếu. Dùng PostgreSQL để chạy biểu thức chính quy.
-- Có hai số tiền hợp lệ, một dòng thiếu và một dòng có dữ liệu nhưng không hợp lệ. Số 0 vẫn hợp lệ.
WITH s(id, a) AS (VALUES (1,'20.50'),(2,'bad'),(3,NULL),(4,'0.00'))
SELECT count(*), count(*) FILTER (WHERE a ~ '^[0-9]+([.][0-9]{1,2})?$'), count(*) FILTER (WHERE a IS NULL) FROM s;
