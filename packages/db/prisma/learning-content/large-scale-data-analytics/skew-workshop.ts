import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const skewCode = `from pyspark.sql import SparkSession, functions as F

spark = (
    SparkSession.builder.master("local[2]")
    .appName("Hub-key skew workshop")
    .config("spark.sql.adaptive.enabled", "false")
    .config("spark.sql.shuffle.partitions", 8)
    .config("spark.ui.enabled", "false")
    .getOrCreate()
)
spark.sparkContext.setLogLevel("ERROR")

def counts(frame, *keys):
    return frame.groupBy(*keys).agg(
        F.count("*").alias("orders"),
        F.count("elapsed_hours").alias("measured"),
        F.count(F.when(F.col("elapsed_hours") <= 24, 1)).alias("on_time"),
    )

def loads(frame, partitions):
    # Capture the partition ID before grouping the diagnostic rows.
    marked = frame.select(F.spark_partition_id().alias("pid")).persist()
    try:
        marked.count()
        present = {row.pid: row["count"] for row in marked.groupBy("pid").count().collect()}
        return sorted(present.get(pid, 0) for pid in range(partitions))
    finally:
        marked.unpersist()

try:
    rows = spark.range(800, numPartitions=4).select(
        F.col("id").alias("shipment_id"),
        F.when(F.col("id") < 720, "CENTRAL")
        .when(F.col("id") < 760, "EAST").otherwise("WEST").alias("hub"),
        F.when(F.col("id") % 5 != 0, 20 + F.col("id") % 11).alias("elapsed_hours"),
    )
    by_hub = rows.repartition(8, "hub")
    bucketed = rows.withColumn(
        "bucket", F.pmod(F.col("shipment_id"), F.lit(16))
    ).repartition(8, "hub", "bucket")
    original_loads = loads(by_hub, 8)
    split_loads = loads(bucketed, 8)
    assert sum(original_loads) == sum(split_loads) == rows.count()
    print("hub-only:" + ",".join(map(str, original_loads)))
    print("hub+bucket:" + ",".join(map(str, split_loads)))

    original = counts(by_hub, "hub")
    partial = counts(bucketed, "hub", "bucket")
    merged = partial.groupBy("hub").agg(*[
        F.sum(name).alias(name) for name in ("orders", "measured", "on_time")
    ]).select("hub", "orders", "measured", "on_time")
    assert not original.exceptAll(merged).limit(1).count()
    assert not merged.exceptAll(original).limit(1).count()
    for row in merged.orderBy("hub").collect():
        print(f"{row.hub}:{row.orders},{row.measured},{row.on_time}")
finally:
    spark.stop()`;

export const skewOutput = [
  "hub-only:0,0,0,0,0,0,80,720",
  "hub+bucket:10,11,90,97,99,101,156,236",
  "CENTRAL:720,576,264",
  "EAST:40,32,13",
  "WEST:40,32,15",
].join("\n");

export const readingSkew = note(
  "measure-and-split-skewed-work",
  b(
    "Diagnose a crowded Spark partition",
    "Tìm phân vùng Spark bị dồn quá nhiều dữ liệu",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The dispatch network has many shipments, but nearly all belong to CENTRAL. A hash partition by hub sends every CENTRAL record to the same partition. Adding more partitions without changing that key does not split its work. In this controlled lab we measure how raw rows are distributed before a grouped calculation, then preserve the calculation while using a temporary bucket.",
          "Mạng điều phối có nhiều vận đơn nhưng gần như tất cả thuộc CENTRAL. Phân vùng theo hàm băm của mã điểm đưa mọi dòng CENTRAL về cùng một phân vùng. Tăng số phân vùng mà không đổi khóa thì vẫn không chia được phần việc của CENTRAL. Trong bài này ta đo cách các dòng thô được phân trước khi nhóm, rồi dùng khóa phụ tạm thời mà vẫn giữ kết quả tính.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run on your computer; the code generates an original synthetic shipment table in Spark and needs no download. The 800 IDs are unique. All orders promise 24 hours; elapsed hours are either a measured duration or null. Disable adaptive execution only to keep this demonstration on eight planned partitions. Measure row counts for those partitions, including empty ones, not elapsed time.",
            "Chạy trên máy; đoạn mã tự tạo bảng vận đơn giả lập trong Spark, không cần tải tệp. Có 800 mã không trùng. Mọi đơn cam kết 24 giờ; thời gian thực tế là số đo hoặc null. Bài tắt tối ưu thích ứng chỉ để giữ tám phân vùng theo kế hoạch. Đo số dòng trong từng phân vùng, kể cả phân vùng rỗng, không đo thời gian chạy.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Repartition first by hub alone. Then add a temporary bucket derived deterministically from the shipment ID and repartition by both fields. Buckets are not physical partitions; Spark can hash multiple buckets to the same partition. In the recorded run, the largest partition falls from 720 to 236 rows. The output sorts the loads, so positions in these printed lists are not partition IDs. Compute additive counts per (hub, bucket), merge them by hub, and compare both directions with the original result before printing. Each printed hub line is orders, measured shipments and confirmed on-time shipments.",
            "Đầu tiên phân lại chỉ theo mã điểm. Sau đó tính nhóm phụ tạm thời từ mã vận đơn rồi phân lại theo cả hai trường. Nhóm phụ không phải phân vùng vật lý: Spark có thể đưa nhiều nhóm phụ vào một phân vùng. Trong lần chạy đã kiểm tra, số dòng của phân vùng lớn nhất giảm từ 720 xuống 236. Danh sách tải được sắp tăng dần nên vị trí trong danh sách in ra không phải mã phân vùng. Đếm theo cặp (điểm, nhóm phụ), gộp theo điểm rồi đối chiếu hai chiều với kết quả gốc trước khi in. Mỗi dòng theo điểm ghi tổng đơn, số đơn có số đo và số xác nhận đúng hẹn.",
          )[lang],
          pythonFence(skewCode),
          outputFence(skewOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Fewer rows in the largest partition does not prove a faster job",
          "Phân vùng lớn nhất ít dòng hơn chưa chứng minh cả công việc chạy nhanh hơn",
        ),
        variation: b(
          "The explicit repartition in this lab makes a skewed input stage visible; an ordinary group-by can already reduce the amount shuffled through partial aggregation. Temporary buckets can add work and are not a universal tuning recommendation. In an actual job, first inspect the expensive stage and its task metrics. This simple merge works for additive counts, not for adding averages, distinct counts with overlapping IDs, or medians.",
          "Bài dùng phép phân lại tường minh để thấy dữ liệu lệch ở một bước đầu vào; phép nhóm thông thường có thể đã giảm lượng trao đổi nhờ tổng hợp từng phần. Khóa phụ có thể làm tăng việc phải xử lý nên không phải cách tối ưu cho mọi tình huống. Khi chạy thật, xác định bước tốn tài nguyên và xem chỉ số từng tác vụ trước. Cách gộp ở đây dùng được với số đếm cộng được, không dùng để cộng trung bình, số lượng không trùng nếu mã trùng giữa các nhóm, hay trung vị.",
        )[lang],
        practice: [
          b(
            `Change only the second threshold from 760 to 780, moving 20 orders from WEST to EAST. Confirm the row totals and the two-way equality checks. Then replace the bucket expression with \`F.lit(0)\`. Compare the largest partition and explain what was lost.`,
            `Chỉ đổi ngưỡng thứ hai từ 760 thành 780 để chuyển 20 đơn từ WEST sang EAST. Kiểm tra tổng dòng và phép đối chiếu hai chiều. Sau đó đổi biểu thức nhóm phụ thành \`F.lit(0)\`. So phân vùng lớn nhất và giải thích vì sao kết quả thay đổi.`,
          ),
          b(
            "The new totals are CENTRAL 720, EAST 60 and WEST 20. With one constant bucket, every CENTRAL shipment has the same pair of keys, so the largest partition must again hold at least 720 rows. Business totals still have to agree.",
            "Tổng mới là CENTRAL 720, EAST 60 và WEST 20. Với nhóm phụ là hằng số, mọi đơn CENTRAL lại có cùng cặp khóa nên phân vùng lớn nhất phải chứa ít nhất 720 dòng. Hai cách vẫn phải cho cùng số đếm nghiệp vụ.",
          ),
        ],
        further: b(
          "Source: [Apache Spark performance tuning](https://spark.apache.org/docs/3.5.10/sql-performance-tuning.html#adaptive-query-execution). Compare the lab's explicit split with the conditions under which Spark adapts physical execution.",
          "Source (tiếng Anh): [Tối ưu hiệu năng Apache Spark](https://spark.apache.org/docs/3.5.10/sql-performance-tuning.html#adaptive-query-execution). So cách chia tường minh trong bài với các trường hợp Spark điều chỉnh kế hoạch vật lý.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What should you verify before keeping the temporary-bucket summary?",
    "Trước khi dùng bảng tổng hợp có nhóm phụ, cần kiểm tra gì?",
  ),
  [
    b(
      "The merged counts equal the original ones at each hub, including measured denominators.",
      "Các số đếm sau gộp khớp kết quả gốc ở từng điểm, kể cả mẫu số có số đo.",
    ),
    b(
      "Every temporary bucket must be a different physical partition.",
      "Mỗi nhóm phụ nhất thiết là một phân vùng vật lý riêng.",
    ),
    b(
      "The laptop run must prove that the cluster will finish faster.",
      "Chạy trên máy cá nhân phải chứng minh cụm thật sẽ nhanh hơn.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
