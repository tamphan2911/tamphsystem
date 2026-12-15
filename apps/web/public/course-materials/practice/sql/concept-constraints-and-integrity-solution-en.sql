-- A nonnegative CHECK and NOT NULL answer different questions. Trace the predicate first; a CHECK rejects false but does not reject unknown.
-- Change the trace to show which rows pass a rule imposing both nonnegative and known amounts.
-- Only recorded zero meets both. In a real table, declare CHECK and NOT NULL explicitly; the workshop tests the actual constraints.
WITH s(id, amount) AS (VALUES (1,-4),(2,0),(3,NULL))
SELECT id FROM s WHERE amount IS NOT NULL AND amount >= 0 ORDER BY id;
