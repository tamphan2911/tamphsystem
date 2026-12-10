import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const adaptivePlanCode = `from contextlib import redirect_stdout
from io import StringIO
from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Compare initial and final Spark plans")
         .config("spark.sql.shuffle.partitions", 12)
         .config("spark.sql.adaptive.coalescePartitions.parallelismFirst", "false")
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")


def plan_flags(report):
    sink = StringIO()
    with redirect_stdout(sink):
        report.explain()
    text = sink.getvalue()
    state = ("final" if "isFinalPlan=true" in text else
             "initial" if "isFinalPlan=false" in text else "static")
    merged = any("AQEShuffleRead coalesced" in line for line in text.splitlines())
    return f"{state},coalesced={str(merged).lower()}"


try:
    shared = spark.range(120, numPartitions=4).select(
        F.when(F.col("id") % 3 == 0, "EAST")
        .when(F.col("id") % 3 == 1, "NORTH").otherwise("SOUTH").alias("hub"),
        F.when(F.col("id") % 4 != 0, F.col("id") % 11).alias("minutes"),
    )
    reference = None
    for name, adaptive, merge in [("static", "false", "false"),
                                  ("aqe", "true", "true"),
                                  ("aqe_no_merge", "true", "false")]:
        spark.conf.set("spark.sql.adaptive.enabled", adaptive)
        spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", merge)
        report = shared.groupBy("hub").agg(F.count("*").alias("total"),
                                           F.count("minutes").alias("measured"))
        before = plan_flags(report)
        rows = sorted((r.hub, r.measured, r.total) for r in report.collect())
        after = plan_flags(report)
        actual = report.rdd.getNumPartitions()
        if reference is None:
            reference = rows
        assert rows == reference
        print(f"{name}:{before} -> {after}; output_partitions={actual}")
    print(";".join(f"{hub}={measured}/{total}" for hub, measured, total in reference))
finally:
    spark.stop()`;

export const adaptivePlanOutput = `static:static,coalesced=false -> static,coalesced=false; output_partitions=12
aqe:initial,coalesced=false -> final,coalesced=true; output_partitions=1
aqe_no_merge:initial,coalesced=false -> final,coalesced=false; output_partitions=12
EAST=30/40;NORTH=30/40;SOUTH=30/40`;

export const readingAdaptivePlan = note(
  "compare-adaptive-plans-after-action",
  b(
    "Compare Spark's initial plan with the plan it ran",
    "So kế hoạch ban đầu với kế hoạch Spark đã chạy",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Earlier labs fixed the shuffle layout to make it easy to inspect. With adaptive query execution (AQE), Spark can use runtime statistics from completed work to revise the remaining physical plan. Test one narrow behavior: merging small post-shuffle partitions. Do not compare performance by timing this tiny local input.",
          "Các bài trước giữ cố định cách chia dữ liệu sau trao đổi để dễ quan sát. Với thực thi truy vấn thích ứng (AQE), Spark có thể dùng số liệu từ phần đã chạy để điều chỉnh kế hoạch cho phần còn lại. Bài này chỉ thử việc gộp các phân vùng nhỏ sau trao đổi. Không dùng thời gian chạy trên đầu vào nhỏ để so hiệu năng.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "No download is needed. Spark creates 120 synthetic dispatches, 40 for each hub, and leaves every fourth duration missing. Run the same aggregation three ways: no AQE, AQE with post-shuffle coalescing, and AQE with that rule disabled. Inspect the same report object before and after collect(). This is ordinary grouped aggregation, not an explicit repartition to a fixed number.",
            "Không cần tải tệp. Spark tạo 120 vận đơn mô phỏng, mỗi điểm 40 đơn; cứ bốn mã thì có một mã thiếu thời gian. Chạy cùng phép tổng hợp theo ba cách: tắt AQE, bật AQE có gộp phân vùng sau trao đổi, và bật AQE nhưng tắt riêng quy tắc gộp. Xem cùng đối tượng báo cáo trước và sau collect(). Bài dùng phép nhóm thông thường, không gọi repartition để ấn định số phân vùng.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(adaptivePlanCode),
          outputFence(adaptivePlanOutput),
          b(
            "Only the second run merged the small shuffle partitions: this fixture's final report used one output partition rather than twelve. The other adaptive run still reached a final plan even though its partition count stayed at twelve. All three runs agree on the complete small report, not just its number of rows.",
            "Chỉ lần thứ hai gộp các phân vùng nhỏ sau trao đổi: với dữ liệu này, kết quả cuối dùng một phân vùng thay vì mười hai. Lần còn lại vẫn có kế hoạch thích ứng cuối dù số phân vùng giữ nguyên mười hai. Cả ba lần cho cùng số liệu ở từng điểm, không chỉ cùng số dòng.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "The flag parser is a convenience for Spark 3.5.10's printed plan, not a stable protocol for other versions. The number one is a measured result for this tiny fixture, not a promise that AQE always produces one partition. In a cluster, compare the final plan and task metrics with the same inputs and semantics.",
          "Hàm đọc cờ chỉ giúp tóm tắt bản in của Spark 3.5.10, không phải giao thức ổn định cho bản khác. Một phân vùng là kết quả đo được với dữ liệu nhỏ này, không phải cứ bật AQE là còn một phân vùng. Trên cụm thật, so kế hoạch cuối và chỉ số tác vụ với cùng đầu vào và cách tính.",
        )[lang],
        practice: [
          b(
            "Change the initial shuffle setting from 12 to 8. Predict what remains unchanged. Then stop before collect() by printing the before value and breaking out of the loop for the aqe run. Can that explain alone establish which final plan actually ran?",
            "Đổi số phân vùng trao đổi ban đầu từ 12 xuống 8. Dự đoán phần kết quả không đổi rồi chạy. Sau đó ở lượt aqe, in giá trị before và thoát vòng lặp ngay trước collect(). Chỉ xem explain lúc đó có xác định được kế hoạch cuối đã chạy không?",
          ),
          b(
            "All measured and total counts stay at 30/40 per hub. In this fixture the coalesced run still used one partition in the eight-partition variation. Without executing the grouped query, the initial plan is not evidence of its final plan. Do not use a later partition inspection as a no-action test: inspection can itself cause planning or execution.",
            "Số đếm mỗi điểm vẫn là 30/40. Khi đặt tám phân vùng ban đầu, dữ liệu này vẫn gộp còn một ở lần bật gộp. Nếu chưa thực thi truy vấn nhóm, kế hoạch ban đầu không chứng minh kế hoạch cuối. Đừng dùng bước kiểm tra phân vùng sau đó để thử không chạy: bản thân bước kiểm tra có thể làm Spark lập hoặc thực thi kế hoạch.",
          ),
        ],
        further: b(
          "Compare the flags with [Spark's documentation on coalescing post-shuffle partitions](https://spark.apache.org/docs/3.5.10/sql-performance-tuning.html#coalescing-post-shuffle-partitions).",
          "Đối chiếu cờ trong kết quả với [tài liệu Spark về gộp phân vùng sau trao đổi](https://spark.apache.org/docs/3.5.10/sql-performance-tuning.html#coalescing-post-shuffle-partitions).",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What does a final adaptive plan without a coalesced reader show?",
    "Kế hoạch thích ứng cuối không có bước đọc phân vùng đã gộp cho biết gì?",
  ),
  [
    b(
      "The query ran with AQE; this plan did not use that coalescing rule.",
      "Truy vấn đã chạy với AQE; kế hoạch này không dùng quy tắc gộp đó.",
    ),
    b(
      "The query could not have run because nothing was coalesced.",
      "Truy vấn chưa thể chạy vì không gộp phân vùng.",
    ),
    b(
      "The underlying data must differ from the static run.",
      "Dữ liệu đầu vào chắc chắn khác lần chạy kế hoạch cố định.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
