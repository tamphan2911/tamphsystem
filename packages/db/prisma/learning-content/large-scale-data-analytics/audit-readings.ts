import { b } from "./contract";

const docs = "https://spark.apache.org/docs/3.5.10/";
const entry = (unit: string, path: string, en: string, vi: string) => ({
  href: `/course-materials/further-reading/big-data-spark-reference-${unit}.pdf`,
  label: b(en, vi),
  source: docs + path,
});

export const bigDataAuditReadings = {
  "trustworthy-baseline": entry("trustworthy-baseline", "api/python/getting_started/quickstart_df.html#DataFrame-Creation", "Spark 3.5.10: DataFrame creation and explicit schema", "Spark 3.5.10: Tạo DataFrame và khai báo kiểu dữ liệu"),
  "local-and-distributed": entry("local-and-distributed", "cluster-overview.html#components", "Spark 3.5.10: Driver, executors and tasks", "Spark 3.5.10: Driver, executor và tác vụ"),
  "ingestion-and-storage": entry("ingestion-and-storage", "sql-data-sources-parquet.html#partition-discovery", "Spark 3.5.10: Discovering Parquet partitions", "Spark 3.5.10: Nhận diện phân vùng Parquet"),
  "dataframe-transforms": entry("dataframe-transforms", "sql-ref-syntax-qry-select-join.html#join-types", "Spark 3.5.10: Join types and retained rows", "Spark 3.5.10: Kiểu phép nối và các dòng được giữ"),
  "sql-and-exploration": entry("sql-and-exploration", "sql-ref-null-semantics.html#aggregate-operator-group-by-distinct-", "Spark 3.5.10: Nulls, grouping and distinct", "Spark 3.5.10: Giá trị thiếu, gom nhóm và loại trùng"),
  "reproducible-report": entry("reproducible-report", "api/python/getting_started/testing_pyspark.html#Option-1:-Using-Only-PySpark-Built-in-Test-Utility-Functions", "Spark 3.5.10: Compare DataFrame results and schemas", "Spark 3.5.10: So sánh kết quả và cấu trúc DataFrame"),
};
