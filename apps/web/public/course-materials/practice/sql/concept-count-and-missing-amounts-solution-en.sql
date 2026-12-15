-- COUNT(*) includes all eligible rows, COUNT(amount) counts known amounts, and COUNT with a zero filter measures recorded zeros only.
-- For branch A only, add a recorded-zero count. Reconcile it with the number of known and missing amounts.
-- Three = one zero + one nonzero + one unknown. The known subtotal is not automatically a complete total.
WITH p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))
SELECT count(*),count(amount),count(*) FILTER (WHERE amount=0) FROM p WHERE branch='A';
