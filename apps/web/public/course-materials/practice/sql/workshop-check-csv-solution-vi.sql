-- Chạy bằng psql trong thư mục chứa import-batch.csv (lệnh copy không chạy trong Query Tool).

-- Nhập dữ liệu thô → đếm số dòng → phân biệt chuỗi rỗng với NULL

BEGIN;

CREATE TEMP TABLE batch_raw (line_no INT PRIMARY KEY NOT NULL, payment_code TEXT, amount_text TEXT, note TEXT);
\copy batch_raw (line_no, payment_code, amount_text, note) FROM 'import-batch.csv' WITH (FORMAT csv, HEADER MATCH)
SELECT COUNT(*) AS source_rows, COUNT(note) AS notes_not_null,
       COUNT(*) FILTER (WHERE note = '') AS empty_notes FROM batch_raw;
SELECT * FROM batch_raw WHERE line_no = 1;

ROLLBACK;
