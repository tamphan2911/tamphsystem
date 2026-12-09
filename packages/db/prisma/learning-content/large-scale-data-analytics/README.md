# Large-Scale Data Analytics

Primary textbook: Jean-Georges Perrin, [Spark in Action, second edition](https://www.manning.com/books/spark-in-action-second-edition), Manning, 2020, ISBN 9781617295522. Verified the title and copyright pages of the copy in the synced Drive library at `UEL/Ebook/Print/4/02. Spark in Action.pdf`. Follow the textbook's structure from Spark architecture and typed data through ingestion, SQL, aggregations and delivery. Use its chapter references as assignments only when directly relevant; the student's runnable material is original and does not require a purchase. Link to [Apache Spark 3.5.10 documentation](https://spark.apache.org/docs/3.5.10/) for the chosen runtime, rather than redistributing the Drive PDF. Some textbook examples use Java; the course examples use Python.

This is an unpublished course in development. Check the existing UEL outline for coverage. Python, basic joins and grouping in SQL, and exploratory analysis are prerequisites. Include a short SQL diagnostic so learners who already know SQL can start without waiting for a separate course.

| Sequence | Textbook and required practice |
| --- | --- |
| A trustworthy local baseline | Begin with CSV ingestion (ch. 7) and the table model (ch. 3). Use pandas string and nullable integer types, explicit grain and null counts; use a seaborn summary to show missing scans separately from lateness. |
| Local and distributed architecture | Chapters 2–5. Observe lazy execution with a plan and an action. Explain what local mode can verify and what it cannot tell us about cluster performance. Juxtapose HDFS-style storage, Spark execution, workers and partitions without requiring a real cluster. |
| Reliable ingestion and columnar storage | §§7.3–7.4 and §§7.8–7.9; Appendix Q. Reject bad rows under explicit rules, ingest semi-structured event records, then write/read Parquet and inspect projection and partition filters. Check whether partition cardinality makes sense for the actual query. |
| Spark DataFrame transformations | §§3.1–3.2 and §§12.2–12.3. Read a schema, filter, join with a cardinality check, derive a field and group at a predictable grain. Keep missing elapsed hours distinct from late deliveries. |
| Spark SQL and EDA | §§11.1–11.3 and §§15.1–15.2. Check SQL/DataFrame parity on the same data, compare workloads across hubs, quantify missingness by source, interpret a paired-sample correlation cautiously, and show summaries rather than collecting the entire table to the driver. |
| Reproducible full report | §§5.2, 6.4 and 17.1. Pin inputs, rerun against a clean directory, test identifier and join assumptions, produce a data-quality report, and justify a decision from a multiple-source pipeline. Distinguish an operational discrepancy from causal evidence. |

## Practice case started

`shipments.csv` is an original synthetic delivery log. Each row is one shipment; `shipment_id` is an identifier string, `hub` and `service` are labels, and the two time fields are measured in hours. Blank elapsed hours mean not observed, not zero and not late. A measured shipment is on time at or below the promised threshold. For each hub report all shipments, those measured, those on time, those not measured, and the on-time rate among those measured. The observed rate is not necessarily the rate for all orders.

Initial code and edge-case tests use Python 3.12, pandas 2.2.3, PySpark 3.5.10 and Java 17. The local tests cover matching the pandas result in Spark, exact-deadline arrivals, empty timing groups, IDs with leading zeroes, duplicate IDs and negative elapsed hours. The course will include browser-safe checks for Python and SQL logic and separate local runnable checks for Spark, which needs a Java runtime. Neither the textbook nor the synthetic fixture includes private learner records.
