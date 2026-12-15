-- Mỗi dòng sau phép nối là một cặp thỏa điều kiện. Mã chi nhánh có thể lặp giữa các vùng; chỉ nối theo chi nhánh sẽ sinh cặp sai.
-- Sửa để mỗi giao dịch chỉ ghép đúng chi nhánh của nó. So số cặp trước và sau khi sửa.
-- Vẫn có đủ ba giao dịch. Chỉ mất ba cặp ghép nhầm vùng.
WITH o(region, branch) AS (VALUES ('N','A'),('S','A'),('S','B')), p(id,region,branch,amount) AS (VALUES (11,'N','A',40),(21,'S','A',60),(22,'S','A',NULL))
SELECT o.region, p.id FROM o JOIN p ON o.branch = p.branch AND o.region = p.region ORDER BY o.region, p.id;
