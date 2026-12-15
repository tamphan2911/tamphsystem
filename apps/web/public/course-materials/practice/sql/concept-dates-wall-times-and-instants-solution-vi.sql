-- Cùng một thời điểm ghi sổ có thể thuộc ngày này theo UTC nhưng sang ngày khác theo giờ nghiệp vụ. Chỉ rõ múi giờ để kết quả không phụ thuộc thiết lập của phiên làm việc.
-- Hiển thị ngày theo giờ Thành phố Hồ Chí Minh thay cho ngày UTC. Tìm các dòng có ngày thay đổi.
-- Mã 2 và 3 vượt qua nửa đêm trong múi giờ báo cáo. Mã 4 vẫn chưa có thời điểm ghi sổ.
WITH p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))
SELECT id, TO_CHAR(posted AT TIME ZONE 'Asia/Ho_Chi_Minh','YYYY-MM-DD') FROM p ORDER BY id;
