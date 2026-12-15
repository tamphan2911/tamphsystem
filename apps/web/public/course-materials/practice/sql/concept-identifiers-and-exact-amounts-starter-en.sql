-- Preserve a code as text even when it contains only digits. Store amounts as exact numeric values after their format is validated.
-- Return the codes as text and the amounts as NUMERIC(6,2). Explain why the codes must not be merged.
-- Run in PostgreSQL, then edit the SELECT below.
WITH s(code, amount_text) AS (VALUES ('001','2.10'),('1','0.20'))
SELECT code, amount_text FROM s ORDER BY code;
