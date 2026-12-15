-- Preserve a code as text even when it contains only digits. Store amounts as exact numeric values after their format is validated.
-- Return the codes as text and the amounts as NUMERIC(6,2). Explain why the codes must not be merged.
-- The result preserves two decimal places without changing either code. Converting both codes to integers would erase their distinct identities.
WITH s(code, amount_text) AS (VALUES ('001','2.10'),('1','0.20'))
SELECT code, CAST(amount_text AS numeric(6,2)) AS amount FROM s ORDER BY code;
