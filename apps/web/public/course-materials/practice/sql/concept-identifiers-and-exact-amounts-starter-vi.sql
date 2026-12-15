-- Giữ mã dưới dạng văn bản kể cả khi mã chỉ có chữ số. Lưu số tiền bằng kiểu số chính xác sau khi đã kiểm tra định dạng.
-- Trả mã ở dạng văn bản và số tiền kiểu NUMERIC(6,2). Giải thích vì sao không được gộp hai mã.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH s(code, amount_text) AS (VALUES ('001','2.10'),('1','0.20'))
SELECT code, amount_text FROM s ORDER BY code;
