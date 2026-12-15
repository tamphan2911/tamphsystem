-- An overall coverage rate weights each group by its eligible row count. Averaging group percentages weights each group equally instead.
-- Return known, eligible and overall percentage, rounded to two decimals. Compare with the simple average of group percentages.
-- Run in PostgreSQL, then edit the SELECT below.
WITH g(branch, known, eligible) AS (VALUES ('A',9,10),('B',0,2))
SELECT branch,100*known/eligible FROM g ORDER BY branch;
