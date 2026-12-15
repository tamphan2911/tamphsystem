-- Tính số giờ thực trôi qua giữa hai mốc nửa đêm liên tiếp sau khi đổi cả hai thành thời điểm tuyệt đối. Số ngày theo lịch và số giờ thực trả lời hai câu hỏi khác nhau.
-- Thay Thành phố Hồ Chí Minh bằng New York. Chạy lại truy vấn và giải thích chênh lệch.
-- Ngày 8/3/2026 vẫn là một ngày theo lịch ở cả hai nơi. Đồng hồ New York nhảy tới một giờ trong ngày này nên giữa hai mốc nửa đêm chỉ có 23 giờ thực.
WITH d(start_at,end_at) AS (VALUES (TIMESTAMP '2026-03-08 00:00',TIMESTAMP '2026-03-09 00:00'))
SELECT EXTRACT(epoch FROM ((end_at AT TIME ZONE 'America/New_York')-(start_at AT TIME ZONE 'America/New_York')))::int / 3600 FROM d;
