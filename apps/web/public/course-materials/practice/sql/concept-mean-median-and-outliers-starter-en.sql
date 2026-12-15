-- Describe the same observed population with mean and median. A large value pulls the mean more than it pulls the middle rank.
-- Add the median and the observed count in PostgreSQL. Explain why the result is not the mean of all four payments.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(amount) AS (VALUES (10),(20),(90),(NULL))
SELECT ROUND(AVG(amount),2) FROM p;
