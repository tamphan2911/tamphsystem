-- Giữ mã dưới dạng văn bản kể cả khi mã chỉ có chữ số. Lưu số tiền bằng kiểu số chính xác sau khi đã kiểm tra định dạng.
-- Trả mã ở dạng văn bản và số tiền kiểu NUMERIC(6,2). Giải thích vì sao không được gộp hai mã.
-- Kết quả giữ hai chữ số thập phân mà không đổi mã. Nếu đổi cả hai mã sang số nguyên thì mất cách phân biệt chúng.
WITH s(code, amount_text) AS (VALUES ('001','2.10'),('1','0.20'))
SELECT code, CAST(amount_text AS numeric(6,2)) AS amount FROM s ORDER BY code;
