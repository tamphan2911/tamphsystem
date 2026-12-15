-- Describe the same observed population with mean and median. A large value pulls the mean more than it pulls the middle rank.
-- Add the median and the observed count in PostgreSQL. Explain why the result is not the mean of all four payments.
-- The observed mean is 40 and median 20 for three known payments. The unrecorded fourth amount cannot enter as zero without evidence.
WITH p(amount) AS (VALUES (10),(20),(90),(NULL))
SELECT ROUND(AVG(amount),2),PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount),COUNT(amount) FROM p;
