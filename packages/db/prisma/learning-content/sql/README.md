# SQL (Intermediate)

Primary text: Anthony DeBarros, [Practical SQL, 2nd edition](https://nostarch.com/practical-sql-2nd-edition/), No Starch Press, 2022. The synced Drive contains the first edition under `UEL/Ebook/Print/5`; do not reuse its page numbers for the second edition. The publisher's second-edition Chapter 3 sample is linked directly. Required instructions and tasks are original and do not depend on access to the paid chapters.

## Sequence

| Book chapters | Learn unit | What an executed query must show |
| --- | --- | --- |
| 1–3 | Workspace, grain, filters and sorting (private draft) | Return posted payments that meet the threshold or have unknown amounts. Preserve payment IDs and make ties deterministic. |
| 4–5 | Types, NULL and data import (private draft) | Load a CSV into a staging table, preserve its source values, classify every record, and reconcile accepted and rejected records. |
| 7–8 | Keys, joins and constraints (private draft) | Use a composite key and a left join to report every branch. Distinguish no posted rows, unknown amounts and known zero. |
| 6, 9, 11 | Aggregation and data quality (private draft) | Aggregate at a stated grain, distinguish all eligible rows from known amounts and zeros, and reconcile weighted coverage. Compare mean and median on PostgreSQL. |
| 12 | Date boundaries and reporting periods | Audit a reporting window with a half-open interval and explicit timezone assumptions. |
| 13 | Subqueries, CTEs and window functions | Compare partition summaries and row-preserving metrics; handle same-date rows and window frames. |
| 17, 19 | Reusable reports and query plans | Compare equivalent queries, inspect an index plan, and test the stored view's output. |
| 20 | Reconciliation capstone | Reconcile an unfamiliar batch across tables; submit the executed SQL and explain exceptions and limitations. |

Use PostgreSQL for the downloadable scripts and for engine-specific behavior. The installed version in the first local rehearsal was PostgreSQL 16.16. The browser uses the existing SQLite/Pyodide path only for portable exercises, with that difference identified in the task. Both language variants use the same SQL and sample data; only the comments differ. Downloadable solutions use the visible sample only and are behind a collapsed answer block. Browser tests vary source rows rather than accepting a typed result.

## Release status

The first four units are provisioned as an unpublished draft with no enrollment code. Each has concept readings, one executable lab, ungraded practice, and a timed review. The import, joins, and aggregation units also have local PostgreSQL workshops. The remaining units, course exams, capstone and complete student-path rehearsal are release prerequisites. Do not publish the draft.

Verification for this unit: PostgreSQL reproduced all five datasets; the SQLite harness rejected six query mistakes and the unchanged starter; the timed review drew ten non-repeating bilingual forms. A local signed-in Chromium rehearsal verified that the draft was not publicly routable, that a fixture-only preview served the correct localized starter and collapsed solution, and that the Learn worker produced the expected sample in Pyodide. Static SQL files contain only synthetic practice data and the visible formative solution. They are not private files or timed assessment keys.

The import chapter follows DeBarros's Chapters 4–5. The required readings explain exact money types, CSV quoting, staging and validation without relying on access to the paid text. The review links to the author's type-selection, casting and CSV exercises, using PostgreSQL 16 documentation where the second-edition sample was written against an older version. The new lab matched five batches in SQLite and PostgreSQL, rejected seven common query mistakes, and drew ten non-repeating review forms. PostgreSQL COPY parsed the actual CSV with the intended leading zeros, NULLs, empty strings and quoted comma, and both localized solutions reconciled to the same counts and amount.

The joins chapter follows DeBarros Chapters 7–8. The readings teach cardinality and composite keys, outer join preservation, and constraints before application. The lab includes reused codes across regions, identical amounts on distinct payments, pending-only branches, an all-unknown amount group, and empty inputs. PostgreSQL reproduced all five reports and both localized solutions; the SQLite harness distinguished eight incorrect queries. The workshop verified the primary-key, foreign-key and CHECK violations and an accepted NULL. The timed review supports ten distinct attempts, and adding the unit preserves the earlier draft and instructor edits.

The aggregation chapter follows DeBarros Chapters 6, 9 and 11 and pairs the author's examples and chapter exercises with the PostgreSQL aggregate reference. The original payment coverage lab includes incomplete amounts, recorded zeros, repeated amounts on different transactions, excluded statuses and small groups, and empty input. PostgreSQL and SQLite agree on all five reports; the checker rejects eleven incorrect queries including the starter. The PostgreSQL workshop verifies how filling unknown amounts with zero changes the mean, median and coverage. The timed bank yields ten non-repeating bilingual forms, and provisioning preserves an earlier instructor edit, enrollment and completion.

Regenerate the downloads with `node --import tsx scripts/generate-sql-course-downloads.ts`. Run `node --import tsx --test scripts/provision-sql.test.ts scripts/provision-sql-import.test.ts scripts/provision-sql-joins.test.ts scripts/provision-sql-aggregation.test.ts` with Python available. Set `SQL_COURSE_DATABASE_URL` to a migrated local test database on `127.0.0.1` to run the transactional PostgreSQL and draft tests. Run `uv run --no-project --with "psycopg[binary]" scripts/check-sql-import-copy.py` to test the actual COPY stream. Do not use a production connection.
