-- Dùng EXISTS nếu chỉ cần biết có dòng khớp hay không. Phép nối thường lặp dòng bên ngoài theo số cặp khớp.
-- Mỗi giao dịch khớp chỉ được trả một lần và không thêm dữ liệu tài khoản. Không dùng DISTINCT để che các dòng do phép nối nhân lên.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(id, account) AS (VALUES (1,'A'),(2,'B'),(3,'C')), f(account) AS (VALUES ('A'),('A'),(NULL))
SELECT p.id FROM p JOIN f ON f.account=p.account ORDER BY p.id;
