-- An overall coverage rate weights each group by its eligible row count. Averaging group percentages weights each group equally instead.
-- Return known, eligible and overall percentage, rounded to two decimals. Compare with the simple average of group percentages.
-- 9/12 is 75%; the unweighted group average is 45%. If no row qualifies, the guarded rate is unknown, not zero.
WITH g(branch, known, eligible) AS (VALUES ('A',9,10),('B',0,2))
SELECT sum(known),sum(eligible),ROUND(100.0*sum(known)/NULLIF(sum(eligible),0),2) FROM g;
