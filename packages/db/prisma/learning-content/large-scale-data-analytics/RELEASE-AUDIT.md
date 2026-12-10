# Large-Scale Data Analytics release audit

Status: unpublished. This records draft evidence and missing work; it is not a release sign-off.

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
| Database and live access        | Prior analytics static assets deploy, but the public course route returns 404. The course is not in the catalog. A curriculum record, production publication, and a progress-preserving release rehearsal still need verification.                                                                                                                  |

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

## Instructional depth to build

The current draft has 142 instructional sessions, plus one optional SQL diagnostic, eight timed assessments and the capstone. The repository's full-course plan calls for at least 150 substantive sessions. The following counts are planning targets, not a claim that these sessions exist. Count a session only after its objective, examples, practice, and checks have been audited.

| Section                   | Draft instructional sessions | Planning target | Next substantive practice                                                                                                                |
| ------------------------- | ---------------------------: | --------------: | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Local baseline            |                           20 |              22 | Diagnose how late-arriving evidence affects different groups, then reconcile a candidate report against an independent local baseline.   |
| Distributed execution     |                           24 |              25 | Interpret task-level spill and distinguish pressure from high but expected shuffle traffic.                                              |
| Ingestion and storage     |                           27 |              26 | Meets the planning count. During release review, check progression and the relevance of each assigned download.                          |
| DataFrame transformations |                           26 |              26 | Meets the planning count. During release review, test both languages and verify ordering and assignment of practice links.               |
| SQL and exploration       |                           27 |              27 | Meets the planning count. Verify that the final evidence and decision tasks work as standalone sessions in both languages.               |
| Reproducible reporting    |                           18 |              24 | Compare competing evidence-based decisions, check reporting at different aggregation levels, and rehearse a complete project submission. |

Provisioning must not use the planning target as evidence of implemented lessons.

Before publishing, verify both languages on the actual student route, execute every worked example, grade plausible correct and wrong submissions, and preview timed draws. Rehearse publishing on a database with existing Learn attempts and completion records. Inspect the course route and only its assigned downloads on the live site after deployment.
