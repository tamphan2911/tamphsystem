# Large-Scale Data Analytics release audit

Status: [live](https://learn.tamph.com/courses/large-scale-data-analytics). Deployment `921fbad8` succeeded.

## Materials and assessments

| What was checked                | Evidence and release decision                                                                                                                                                                                                                                                                                                                       |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary text                    | Perrin, _Spark in Action_, second edition, ISBN 9781617295522. The Drive copy identified in the [course map](README.md) is for internal reference. Use the chapter and section assignments in the map; do not distribute that copy as a course download.                                                                                            |
| Local input                     | The baseline, chart, Spark plan, Parquet and DataFrame export labs each use the synthetic shipment CSV. The joins and paired analysis also use the synthetic route lookup; the final report additionally uses the scan snapshot. Keep each link with the code that reads it.                                                                        |
| Temporal data                   | The effective-dated join uses only dated-dispatches.csv and route-versions.csv. The as-of window uses only release-history.csv. Do not attach the ordinary shipment fixture to either lesson.                                                                                                                                                       |
| Text and distributed processing | The scan intake lesson uses the JSON Lines fixture; the raw-text lesson uses the separate scanner console fixture. The skew lab generates rows in Spark, and the HDFS lesson has no local dependency. Do not attach the earlier CSV to either of those lessons.                                                                                     |
| Versioned scans                 | The reconciliation lesson uses only scan-batch-hours.csv and scan-batch-minutes.jsonl. The first is flat and measured in hours; the second is nested and measured in minutes. The in-browser exercise has its own inputs.                                                                                                                           |
| Incremental loading             | The transaction lab uses only staged-shift-one.jsonl and staged-shift-two.jsonl. Both contain normalized whole minutes. A third synthetic batch is embedded to trigger rollback. The browser simulation supplies its own batches.                                                                                                                   |
| Weekly revisions                | The pandas lab uses only week-dispatch-cutoff.csv and week-scan-cutoff.csv. The chart uses embedded counts and needs no CSV; the graded exercise has its own integer-clock inputs.                                                                                                                                                                  |
| Reconciliation across sources   | Only the reconciliation lab uses source-dispatches.csv, source-gate.csv and source-proof.csv. The follow-up ECDF embeds verified pairs. The browser exercise supplies separate JSON inputs and tests conflicts, zero and leading zeros.                                                                                                             |
| Shuffle and cache evidence      | Only the shuffle-grain and cache labs use execution-batches.csv. The browser problem uses synthetic phase metrics and does not require Spark. It tests missing counters, mixed reads, and the absence of a job.                                                                                                                                     |
| Notebook and capstone           | The notebook uses the four-week manifest and shared Python file. The script handoff does not require the notebook. The capstone uses three dedicated inputs and has an instructor rubric. Do not substitute the worked-report inputs.                                                                                                               |
| External reading                | Spark DataFrame explain, text/JSON/CSV/Parquet, SQL joins and null semantics, correlation, and performance tuning are task-specific. Hadoop storage architecture is relevant only to the storage comparison. pandas grouping and NBClient are relevant to notebook authoring and reproducibility. No external login is required for a core example. |
| Timed reviews                   | Six section reviews have separate 10-attempt pools. The midterm currently follows DataFrame transformations, the fourth section; the final covers all six. Recalculate placement and assess new outcomes when adding instructional sessions.                                                                                                        |
| Database and live access        | Local publication preserved existing learner state and instructor edits. In production the course is listed, both locale overviews return 200, and the midterm redirects guests to sign in. All 37 distinct assigned local assets returned 200 and matched the repository content. Signed-in coverage was tested on a local enrolled account. |

The adaptive and occupancy labs generate their own tables and attach no files. The occupancy coding exercise supplies partition metrics internally; it does not imply those metrics came from a student Spark installation.

The task retry and source-byte labs also generate their inputs and attach no files. Their monitored evidence comes from each script's own localhost Spark UI. The normalized attempt exercise uses independent inputs, including an ambiguous commit, a missing partition and a valid zero.

The Parquet layout and Spark shuffle labs generate their inputs. The layout exercise supplies independent file metadata in the editor. A candidate file count is not presented as a byte or timing measurement; the Spark lab reports actual shuffle and spill signals for its controlled runs.

The distinct-customer and pooled-percentile labs have embedded input, not downloads. They independently compare Spark's exact operations with key deduplication and frequency-based aggregation. The browser exercise has separate data and checks a compact histogram representing a billion measured durations.

The approximation labs generate their inputs directly in Spark and distinguish exact count error from rank tolerance. The separate browser audit uses integer basis-point comparisons, rejects rounded boundary decisions, and retains an unknown state for zero known customers.

The checkpoint and report publication labs have embedded fixtures. The first verifies Spark's local lineage transition, not durable recovery. The second verifies single-writer local publication, repeated activation and rollback; it does not claim power-loss or multi-writer safety. The browser exercise checks separate synthetic versions, including duplicate, stale, incomplete and corrupted evidence.

The correction ledger and the read-snapshot lab generate their own SQLite tables and need no attachments. The standalone browser exercise numbers submitted batches, including rejections; those numbers are distinct from the SQL ledger's committed release sequence.

The schema-evolution and row-group labs generate temporary Parquet files. The first retains IDs, nullable values and source versions; the second verifies row parity with and without statistics. The browser exercise uses synthetic file metadata and does not require Arrow or downloads.

The compaction lab verifies schema and logical row equality rather than raw byte identity. The bounded backfill lab and its separate browser test preserve the manifest, enforce an exclusive end date, and check unaffected rows directly. Both labs generate their own source data; the browser exercise requires no packages or downloads.

Only the exact-duration unit lab attaches mixed-unit-feed.csv. The quarantine gate embeds separate, already-classified rows and tests both required-source presence and source-specific rejection limits. Its browser exercise uses synthetic aggregate inputs; it needs no file or external package.

The delivery manifest and approved repair labs embed all input. The manifest compares distinct expected IDs, row counts and exact bytes; the browser exercise uses independent receipt metadata. The repair example journals original rejections and checks an atomic collision rollback and an exact retry.

The dock labs embed typed rows. They verify that a measured zero is distinct from a missing value, and that two extracts with equal row counts can still have additions, removals and edits. The browser exercise uses independent inputs and explicitly rejects duplicate and null IDs. No file links are needed.

Only the changing-schedule lesson uses cold-room-schedule.csv and cold-room-observations.csv. The row-versus-clock lab embeds a different, irregular feed. The browser exercise uses its own queries and tests duplicate timestamps, group isolation, empty windows and measured zero.

The allocation-revision lab embeds prevalidated full replacement records. It separates receipt cutoffs from revision priority, retains cancellations in resolved state, and rejects conflicting visible payloads even for a superseded revision. The separate output-contract lab embeds an independent typed reference and checks row copies in both directions. The browser exercise uses its own inputs and needs no downloads.

Only the nested-item audit uses nested-load-items.jsonl. It checks parent grain and separates empty arrays, null arrays and null elements. The charge-allocation and local-business-date labs embed different inputs; the browser allocation exercise has independent data. The business-date lab keeps original UTC instants and checks the local daily cutoff across seasons.

The interval, tag-bridge and service-rollup labs have embedded inputs. They verify union duration, additive totals at shipment grain and aggregation levels, respectively. The interval exercise has independent inputs, including a multi-trillion-minute range; it uses no files or extra packages.

The SQL parity and common-service-mix labs embed separate inputs. The first verifies detail and subtotal results and demonstrates an injected service mapping defect. The second checks positive-weight strata for measured support before standardizing. The browser exercise supplies independent SQLite tables with missing groups and duplicates; it does not need a file download.

Only the scan-stage coverage lab uses scan-audit-manifest.csv and scan-audit-events.csv. It checks the four stage patterns by hub and shift before interpreting coverage. The browser panel has independent fixtures. The paired-method lesson embeds counts and conditions its test on discordant pairs; it reports unknown pairs separately and does not claim improvement in delivery outcomes.

The fixed-observation and stratified-follow-up labs embed their own data. They distinguish cutoff eligibility, confirmation arrival, and unresolved sample outcomes. The browser exercise uses independently specified strata and exact fractional weights. Its computed range is not a confidence interval or a bound for the entire population.

Only the pooled-versus-service correlation lab uses service-pair-audit.csv. It compares coverage and association independently and demonstrates a sign reversal without inferring causality. The leave-one-out lesson embeds a separate influential record. The browser exercise uses its own pairs, including measured zero, duplicates, missing values, and constant inputs.

Only the alert holdout uses weekly-alert-audit.csv. It separates threshold selection on the early weeks from a frozen evaluation on later weeks, with independent labels and unscored cases reported separately. The SQLite evidence lab embeds separate records; the browser scorecard receives an already frozen rule and independent inputs.

Only the hub workload lab reads hub-alert-workload.csv. Pending alerts count toward work but not precision, and low-volume weeks stay outside scored denominators. Its browser SQL task uses independent rows. The uncertainty lab embeds binomial counts and states the conditions for its Wilson intervals, including that no denominator means no estimate.

Only the independent-cohort lab reads followup-cohort-audit.csv. It checks a frozen alert rule with predeclared evidence and capacity gates, and verifies that new labels do not alter recorded workload. The gate exercise uses new in-browser cohorts. The decision brief restates the evidence and requires no download.

Only the two successive-extract labs attach dispatch-extract-first.csv and dispatch-extract-corrected.csv. One reconciles additions, removals and hub transfers; the other compares fixed-promise measured pairs without mistaking a reporting correction for an operational change. The browser audit has independent extracts and rejects duplicate shipment IDs.

The policy comparison and fleet bounds labs embed separate inputs. The former preserves disagreement at the promise boundary; the latter uses the fixed manifest and distinguishes an unresolved target from a ruled-out target. The browser bounds exercise uses independent aggregate inputs, including a zero roster and an entirely unresolved hub. None use the earlier source downloads.

The evidence-revision and follow-up labs embed separate inputs. One audits withdrawals and corrections by stable ID, including changes that cancel in the aggregate. The other compares outcomes at one hub while keeping all outside cases unknown; it does not assign outcome probabilities. The follow-up browser exercise supplies independent cases. Only the local handoff lab uses verification-handoff.csv. Exact reruns reproduce the evidence file, reordering changes provenance without changing counts, and invalid inputs cannot overwrite earlier evidence.

The correction, competing-publisher and retention labs embed independent inputs. The correction compares expected versus observed deltas by hub, including compensating errors. The SQLite lab uses two connections with deliberately interleaved actions and verifies generation, input revision and retry behavior on one database. The retention lab computes eligibility without deleting files. The browser exercise models the request queue with separate inputs and no SQLite dependency.

The format-parity, independent-reference and negative-control labs embed distinct synthetic inputs. They test typed metric parity separately from display, compare states by exact shipment IDs, and demonstrate that invalid candidates do not replace the visible release in the simulation. The separate browser exercise distinguishes absent from unresolved and rejects even identical duplicates. It does not use capstone inputs.

The decision-table and investigation labs use different embedded shift summaries. The first distinguishes undefined rates from measured zero and retains raw count pairs; the second applies predeclared thresholds and does not infer causes from the selected action. The browser exercise uses new policies and verifies threshold equality. The clean-room lab creates its own temporary files, including a same-named decoy, and launches a fresh process. None use capstone downloads.

The proof-arrival and hub-shift baseline labs use separate embedded inputs. The former accounts for different dispatch ages before comparing proof availability; the latter catches offsets hidden by the fleet total. The spill example uses synthetic task metrics and points to Spark's executor task metrics, not an unrelated lab file.

Reporting rollup and recommendation sensitivity use separate inline data. The browser exercise uses independent rows and distinguishes missing versus zero groups. Only the route-flag rehearsal attaches project-rehearsal-flags.csv. The brief rehearsal is self-contained and does not reveal the capstone results.

## Instructional coverage and release gates

The draft has 150 instructional sessions: local baseline 22; distributed execution 25; ingestion and storage 27; DataFrame transformations 26; SQL and exploration 27; reproducible reporting 23. The optional SQL diagnostic, eight timed assessments and the graded capstone are separate.

- Draft assembly checked: 160 stable session IDs across six modules, eight timed assessments, and the instructor-graded capstone after the final. Both languages use the same link targets and all local assets exist. Checked 61 distinct external targets; the Statistics Canada weighting page opened in browsing despite rejecting the direct automated request.
- All 126 course checks passed with Python, Spark, notebooks and Pyodide enabled. An enrolled local test user loaded all 160 session URLs in each language. A section review, midterm and final opened through the timed exercise API without leaking grading keys.
- The rollback-only PostgreSQL 16 rehearsal published the valid draft and redeemed an enrollment code. It rejected unrelated and reordered drafts, preserved old and draft attempts, a completion and an instructor edit, and did not republish after manual unpublication. The complete Learn setup ran twice on a separate local copy and produced one published course, one release marker and one enrollment code.
- Verified on the production site: the catalog links to the course, both language overviews render, the midterm requires sign-in, and all 37 locally hosted files assigned by the curriculum are reachable. Production signed-in activity was not created.

## Follow-up: Syllabus and coding companions

Checked the supplied UEL syllabus `56 Đề cương Phân tích dữ liệu quy mô lớn.docx` against the published sequence. Its detailed practical topics include pandas, seaborn, Hadoop, Spark DataFrames, Spark SQL, Jupyter, missing values, correlation and reproducibility. The older general description mentions R, but the detailed practical sequence and existing main textbook support the current Python/Spark path. Retain the Drive copy of *Spark in Action*, second edition, as the teaching reference; no commercial pages are served in the course.

The populated fixture has 160 sessions in six sections. All non-assessment bodies are available in both languages. Checked 38 distinct session-linked practice assets after language substitution; every live download matched the repository byte for byte. Of 68 external targets, 67 returned 200 in the automated check. Penn State STAT 506 had a certificate-chain error with the test client's trust store; Windows curl returned 200 and the assigned population-total passage was present. Both production previews show all six reviews. A rehearsal drew ten successive non-repeating bilingual forms from each of the six reviews, the midterm and the final.

Open work before the next sign-off:

- Add separate English and Vietnamese Jupyter starter and solution notebooks to the 46 Python-editor exercises. The existing translated dispatch exploration notebook belongs to its own lesson and does not cover these exercises. The 46 starters use 37 JSON, four CSV, four SQLite, and one raw-text input contract. Keep the browser bootstrap out of local SQLite notebooks. Provide a declared sample and expected output but no hidden grading inputs. Test the reference in a clean kernel and preserve the original browser grader.
- In SQL and exploration, the existing dispatch-shift lesson compares coverage but does not name or define MCAR, MAR and MNAR or distinguish evidence from assumptions. None of the existing timed banks explicitly tests these distinctions. Extend the relevant theory and low-stakes practice and add distinct reasoning items to the section review and final using the existing assessment rules. [Hughes et al., Box 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC6693809/#dyz032-BOX1) supports the definitions; the shipping examples should remain original.
