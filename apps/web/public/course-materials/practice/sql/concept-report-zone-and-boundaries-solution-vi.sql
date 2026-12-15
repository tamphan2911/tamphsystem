-- Đổi mốc nửa đêm theo giờ địa phương thành thời điểm tuyệt đối trước khi so với cột thời điểm ghi sổ.
-- Thay mốc dưới UTC bằng nửa đêm đầu ngày 1/2 ở Thành phố Hồ Chí Minh. Chưa thêm mốc trên; truy vấn này chỉ kiểm tra đầu kỳ.
-- Mốc đầu kỳ địa phương là 17:00 UTC ngày 31/1. Mã 2 đúng mốc nên được tính.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id FROM p WHERE posted >= (TIMESTAMP '2026-02-01 00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh') ORDER BY id;
