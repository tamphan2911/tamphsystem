-- Validate the whole amount before casting. The example accepts nonnegative text with up to two fractional digits, then totals accepted rows separately from review and rejection.
-- Count all source rows, accepted amounts and missing amounts in one result. Use PostgreSQL for the regular expression.
-- There are two accepted amounts, one missing, and one nonmissing rejection. Zero is accepted.
WITH s(id, a) AS (VALUES (1,'20.50'),(2,'bad'),(3,NULL),(4,'0.00'))
SELECT count(*), count(*) FILTER (WHERE a ~ '^[0-9]+([.][0-9]{1,2})?$'), count(*) FILTER (WHERE a IS NULL) FROM s;
