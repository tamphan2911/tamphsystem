-- Validate the whole amount before casting. The example accepts nonnegative text with up to two fractional digits, then totals accepted rows separately from review and rejection.
-- Count all source rows, accepted amounts and missing amounts in one result. Use PostgreSQL for the regular expression.
-- Run in PostgreSQL, then edit the SELECT below.
WITH s(id, a) AS (VALUES (1,'20.50'),(2,'bad'),(3,NULL),(4,'0.00'))
SELECT id, CASE WHEN a ~ '^[0-9]+([.][0-9]{1,2})?$' THEN a::numeric END FROM s ORDER BY id;
