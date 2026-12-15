-- Loại đúng mốc bắt đầu kỳ tiếp theo bằng mốc trên không bao gồm. Thời điểm chưa biết được tách riêng, không tự gán ngày.
-- Sửa bộ lọc tháng để không lấy thời điểm đầu tiên của tháng 3. Chỉ ra riêng dòng thiếu thời điểm, không đưa nó vào kết quả tháng.
-- Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id FROM p WHERE posted BETWEEN TIMESTAMPTZ '2026-01-31 17:00+00' AND TIMESTAMPTZ '2026-02-28 17:00+00' ORDER BY id;
