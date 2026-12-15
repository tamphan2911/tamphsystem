-- Đếm phần dữ liệu thỏa điều kiện trước khi đề xuất chỉ mục. Nếu tỷ lệ dòng đủ điều kiện rất nhỏ, chỉ mục có thể hữu ích, nhưng bộ lập kế hoạch không nhất thiết chọn nó.
-- Đo độ chọn lọc của trạng thái hiếm. Trả số dòng đủ điều kiện và tỷ lệ trên cả bảng.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH e AS (SELECT i, CASE WHEN i%50=0 THEN 'rare' ELSE 'common' END AS status FROM generate_series(1,100) AS g(i))
SELECT count(*),count(*) FILTER (WHERE status='common') FROM e;
