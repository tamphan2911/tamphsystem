-- Đếm phần dữ liệu thỏa điều kiện trước khi đề xuất chỉ mục. Nếu tỷ lệ dòng đủ điều kiện rất nhỏ, chỉ mục có thể hữu ích, nhưng bộ lập kế hoạch không nhất thiết chọn nó.
-- Đo độ chọn lọc của trạng thái hiếm. Trả số dòng đủ điều kiện và tỷ lệ trên cả bảng.
-- Có hai trên một trăm dòng khớp. Nguồn nhỏ vẫn có thể quét nhanh hơn; bài thực hành đo trên một bảng lớn hơn có chỉ mục.
WITH e AS (SELECT i, CASE WHEN i%50=0 THEN 'rare' ELSE 'common' END AS status FROM generate_series(1,100) AS g(i))
SELECT count(*) FILTER (WHERE status='rare'),ROUND(100.0*count(*) FILTER (WHERE status='rare')/count(*),2) FROM e;
