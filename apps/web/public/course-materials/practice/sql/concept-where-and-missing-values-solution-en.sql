-- An unknown comparison does not pass WHERE. State the two eligibility paths explicitly and apply status to both.
-- Amend the query to include unknown amounts while still excluding entries that are not posted.
-- ID 3 enters through IS NULL. ID 4 meets the amount condition but not the status condition.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT id FROM p WHERE status = 'posted' AND (amount >= 40 OR amount IS NULL) ORDER BY id;
