-- Khóa khớp và số tiền khớp là hai kiểm tra riêng. Nếu khóa chỉ có một phía, phân loại phần thiếu bằng chứng trước khi tính chênh lệch.
-- Trả một trạng thái cho mỗi khóa trong mẫu: khớp, chỉ có sổ nội bộ hoặc chỉ có sao kê.
-- Cả hai bên tổng 80, nhưng B và C vẫn là ngoại lệ. Nhánh khớp đơn giản phù hợp với mẫu này vì A là khóa chung duy nhất và hai số tiền đã biết, bằng nhau.
WITH l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)
SELECT k,CASE WHEN l.k IS NULL THEN 'statement only' WHEN s.k IS NULL THEN 'ledger only' ELSE 'match' END FROM keys LEFT JOIN l USING(k) LEFT JOIN s USING(k) ORDER BY k;
