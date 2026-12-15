-- An unknown comparison does not pass WHERE. State the two eligibility paths explicitly and apply status to both.
-- Amend the query to include unknown amounts while still excluding entries that are not posted.
-- Run in PostgreSQL, then edit the SELECT below.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id FROM p WHERE status = 'posted' AND amount >= 40 ORDER BY id;
