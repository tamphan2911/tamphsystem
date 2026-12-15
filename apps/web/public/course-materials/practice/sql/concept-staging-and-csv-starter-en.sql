-- This fixture shows the text cells after a correctly configured CSV read. A delimiter inside a quoted field never creates a new column. SQL NULL and an empty string are kept separate for validation.
-- Add a classification for missing, blank and present amounts. Do not replace the original source cells.
-- Run in PostgreSQL, then edit the SELECT below.
WITH s(id, memo, amount_text) AS (VALUES (1,'fee, gross','0'),(2,'', ''),(3,'late',NULL))
SELECT id, memo, amount_text FROM s ORDER BY id;
