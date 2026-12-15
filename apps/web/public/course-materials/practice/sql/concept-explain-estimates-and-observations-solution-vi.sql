-- Biết trước số dòng thực tế cần đối chiếu rồi mới chạy EXPLAIN ANALYZE. Dùng ví dụ chỉ đọc: tùy chọn ANALYZE của EXPLAIN thực thi câu lệnh thật.
-- Dùng truy vấn kiểm tra bộ lọc i=10 trả bao nhiêu dòng. Sau đó đặt EXPLAIN (ANALYZE, TIMING OFF) trước câu đã sửa và đối chiếu số dòng thực tế với kết quả của em.
-- Truy vấn sửa trả đúng một dòng. Tìm số dòng thực tế trong kế hoạch; không coi chi phí ước lượng là số mili giây.
WITH e AS (SELECT i FROM generate_series(1,10) AS g(i))
SELECT i FROM e WHERE i=10 ORDER BY i;
