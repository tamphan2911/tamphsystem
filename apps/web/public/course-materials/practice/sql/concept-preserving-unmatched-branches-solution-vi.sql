-- LEFT JOIN giữ chi nhánh không có giao dịch dưới dạng một dòng bù. Kiểm tra mã ở phía giao dịch để phân biệt dòng bù với giao dịch thật chưa ghi số tiền.
-- Gom theo đủ cột khóa của chi nhánh và trả hai số đếm: số giao dịch và số giao dịch có số tiền.
-- Chi nhánh A miền Nam có hai giao dịch thật nhưng chỉ một giao dịch có số tiền. Chi nhánh B miền Nam vẫn xuất hiện với cả hai số đếm bằng 0.
WITH o(region, branch) AS (VALUES ('N','A'),('S','A'),('S','B')), p(id,region,branch,amount) AS (VALUES (11,'N','A',40),(21,'S','A',60),(22,'S','A',NULL))
SELECT o.region,o.branch,count(p.id),count(p.amount) FROM o LEFT JOIN p USING(region,branch) GROUP BY o.region,o.branch ORDER BY o.region,o.branch;
