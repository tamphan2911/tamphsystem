-- Run with psql from the folder containing import-batch.csv; the copy command is not Query Tool SQL.

-- Import raw text → count stored rows → distinguish blank text from NULL

BEGIN;

CREATE TEMP TABLE batch_raw (line_no INT PRIMARY KEY NOT NULL, payment_code TEXT, amount_text TEXT, note TEXT);
\copy batch_raw (line_no, payment_code, amount_text, note) FROM 'import-batch.csv' WITH (FORMAT csv, HEADER MATCH)
SELECT COUNT(*) AS source_rows, COUNT(note) AS notes_not_null,
       COUNT(*) FILTER (WHERE note = '') AS empty_notes FROM batch_raw;
SELECT * FROM batch_raw WHERE line_no = 1;

ROLLBACK;
