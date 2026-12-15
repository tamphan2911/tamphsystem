-- Dùng EXISTS nếu chỉ cần biết có dòng khớp hay không. Phép nối thường lặp dòng bên ngoài theo số cặp khớp.
-- Mỗi giao dịch khớp chỉ được trả một lần và không thêm dữ liệu tài khoản. Không dùng DISTINCT để che các dòng do phép nối nhân lên.
-- Mã 1 đủ điều kiện dù bảng tra có nhiều dòng khớp. Mã tài khoản NULL không chứng minh một tài khoản cụ thể có hay không có trong danh sách.
WITH p(id, account) AS (VALUES (1,'A'),(2,'B'),(3,'C')), f(account) AS (VALUES ('A'),('A'),(NULL))
SELECT p.id FROM p WHERE EXISTS (SELECT 1 FROM f WHERE f.account=p.account) ORDER BY p.id;
