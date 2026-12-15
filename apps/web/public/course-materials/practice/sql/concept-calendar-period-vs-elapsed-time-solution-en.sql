-- Compare elapsed hours between two adjacent local midnights after converting both to instants. Calendar day count and elapsed hours answer different questions.
-- Replace Ho Chi Minh City with New York. Re-run the query and explain the difference.
-- March 8, 2026 is one local day in both zones. New York advances the clock that day, so only 23 elapsed hours separate its midnights.
WITH d(start_at,end_at) AS (VALUES (TIMESTAMP '2026-03-08 00:00',TIMESTAMP '2026-03-09 00:00'))
SELECT EXTRACT(epoch FROM ((end_at AT TIME ZONE 'America/New_York')-(start_at AT TIME ZONE 'America/New_York')))::int / 3600 FROM d;
