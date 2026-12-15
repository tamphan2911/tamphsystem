-- Báo cáo dùng lại phải xác định cấp dữ liệu và có loại các giá trị chưa đo hay không. Đặt tên cột ổn định và không dựa vào thứ tự ngầm định của khung nhìn.
-- Viết SELECT làm định nghĩa cho khung nhìn mỗi chi nhánh một dòng: trả known_amount và unknown_count, không lưu ảnh chụp kết quả. Khi hiển thị, dùng ORDER BY ở truy vấn ngoài.
-- Theo định nghĩa truy vấn, miền Nam có tổng đã biết là 20 và một khoản thiếu. Bài lab kiểm tra việc cập nhật bằng một khung nhìn thật trong cơ sở dữ liệu.
WITH e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL)),
branch_report AS (SELECT branch,SUM(amount) AS known_amount,COUNT(*)-COUNT(amount) AS unknown_count FROM e GROUP BY branch) SELECT branch,known_amount,unknown_count FROM branch_report ORDER BY branch;
