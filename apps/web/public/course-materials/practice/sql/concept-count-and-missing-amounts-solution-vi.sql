-- COUNT(*) đếm mọi dòng đủ điều kiện; COUNT(amount) đếm số có dữ liệu; thêm điều kiện bằng 0 chỉ đếm các số 0 có ghi nhận.
-- Chỉ xét chi nhánh A, thêm số đếm giá trị bằng 0 đã ghi. Đối chiếu với số khoản đã biết và số khoản bị thiếu.
-- Ba dòng gồm một khoản bằng 0, một khoản khác 0 và một khoản chưa biết. Tổng các khoản đã biết không mặc nhiên là tổng đầy đủ.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT count(*),count(amount),count(*) FILTER (WHERE amount=0) FROM p WHERE branch='A';
