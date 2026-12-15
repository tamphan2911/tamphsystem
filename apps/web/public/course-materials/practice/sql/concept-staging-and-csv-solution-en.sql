-- This fixture shows the text cells after a correctly configured CSV read. A delimiter inside a quoted field never creates a new column. SQL NULL and an empty string are kept separate for validation.
-- Add a classification for missing, blank and present amounts. Do not replace the original source cells.
-- ID 1 has one memo cell and a present zero. Inspect the original CSV and COPY options if blank and NULL collapse unexpectedly.
WITH s(id, memo, amount_text) AS (VALUES (1,'fee, gross','0'),(2,'', ''),(3,'late',NULL))
SELECT id, CASE WHEN amount_text IS NULL THEN 'missing' WHEN amount_text = '' THEN 'blank' ELSE 'present' END FROM s ORDER BY id;
