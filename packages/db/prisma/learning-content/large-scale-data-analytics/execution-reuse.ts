import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";
import { executionInput } from "./execution-grain";

export const executionReuseCode = `from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from pyspark import StorageLevel
from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Delivery report reuse")
         .config("spark.sql.shuffle.partitions", "2")
         .config("spark.sql.adaptive.enabled", "false")
         .config("spark.ui.enabled", "false").getOrCreate())
sc = spark.sparkContext
sc.setLogLevel("ERROR")
tracker = sc.statusTracker()


def label(name):
    sc.setJobGroup(name, name)


def jobs(name):
    # This experiment needs only evidence of work, not a fixed job count.
    return "present" if tracker.getJobIdsForGroup(name) else "none"


def plan_source(report):
    output = StringIO()
    with redirect_stdout(output):
        report.explain()
    return "cached" if "InMemoryTableScan" in output.getvalue() else "uncached"


def summarize(shared, key):
    return shared.groupBy(key).agg(F.count("*").alias("measured"), F.sum("late").alias("late"))


def show(tag, shared, key):
    label(tag)
    report = summarize(shared, key)
    source = plan_source(report)
    rows = sorted(report.collect(), key=lambda row: row[key])
    detail = ";".join(f"{row[key]}={row.late}/{row.measured}" for row in rows)
    print(f"{tag}:plan={source};jobs={jobs(tag)};{detail}")


try:
    label("define")
    source = (spark.read.option("header", True)
              .schema("shipment_id STRING, hub STRING, service STRING, promised_minutes INT, elapsed_minutes INT")
              .csv(Path("execution-batches.csv").resolve().as_uri()))
    shared = (source.filter(F.col("elapsed_minutes").isNotNull())
              .select("hub", "service", (F.col("elapsed_minutes") > F.col("promised_minutes")).cast("int").alias("late")))
    print(f"define:jobs={jobs('define')}")
    show("before", shared, "hub")
    label("define-cache")
    shared.persist(StorageLevel.MEMORY_AND_DISK)
    preview = plan_source(summarize(shared, "hub"))
    print(f"define-cache:plan={preview};jobs={jobs('define-cache')}")
    label("warm")
    count = shared.count()
    print(f"warm:jobs={jobs('warm')};measured={count}")
    show("by-hub", shared, "hub")
    show("by-service", shared, "service")
    shared.unpersist(blocking=True)
    # Build a new report after removing the cached relation.
    show("released", shared, "hub")
finally:
    spark.stop()`;

export const executionReuseOutput = `define:jobs=none
before:plan=uncached;jobs=present;EAST=0/1;NORTH=1/4;SOUTH=2/4
define-cache:plan=cached;jobs=none
warm:jobs=present;measured=9
by-hub:plan=cached;jobs=present;EAST=0/1;NORTH=1/4;SOUTH=2/4
by-service:plan=cached;jobs=present;BULK=1/3;EXPRESS=1/3;STANDARD=1/3
released:plan=uncached;jobs=present;EAST=0/1;NORTH=1/4;SOUTH=2/4`;

export const readingExecutionReuse = note(
  "trace-materialized-reuse-and-release",
  b(
    "Check whether two Spark reports reuse work",
    "Kiểm tra hai báo cáo Spark có dùng lại kết quả trung gian",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The hub report and the service report both need the measured subset and a late flag. Reusing a Python variable does not store the results of those transformations. Persist a shared DataFrame only when the repeated work and the storage cost justify it; prove reuse with the plan and actions, not a stopwatch on 13 rows.",
          "Báo cáo theo điểm và theo dịch vụ đều cần nhóm có số đo và cờ giao trễ. Dùng lại một biến Python không đồng nghĩa với lưu kết quả các phép biến đổi. Chỉ lưu DataFrame trung gian khi đáng giảm việc lặp so với chi phí lưu; kiểm tra qua kế hoạch và lệnh thực thi, không bấm giờ trên 13 dòng.",
        )[lang],
        method: [
          localSparkSetup[lang],
          executionInput[lang],
          b(
            "Start a fresh session. Give each step a job-group label so the tracker can tell whether it submitted a job. First build the pipeline with an explicit CSV schema, then run an uncached hub report. Declare persist() and inspect a new plan without running an action. Warm the shared cache with count(), run two reports, then remove the cache with blocking unpersist() and build a fresh report. Count strictly late orders only among the measured subset.",
            "Mở phiên Spark mới. Đặt nhãn nhóm công việc cho từng bước để bộ theo dõi cho biết bước nào đã gửi việc chạy. Đầu tiên khai báo quy trình với lược đồ CSV rõ ràng, rồi chạy báo cáo theo điểm chưa qua bộ nhớ đệm. Gọi persist() và đọc kế hoạch mới mà chưa chạy lệnh lấy kết quả. Dùng count() để nạp dữ liệu vào bộ nhớ đệm, chạy hai báo cáo, chờ unpersist() gỡ bộ nhớ đệm rồi lập báo cáo mới. Chỉ đếm giao trễ khi số phút vượt cam kết, trong nhóm có số đo.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(executionReuseCode),
          outputFence(executionReuseOutput),
          b(
            "The cache appears in the plan before any tagged job has run. After warm, each report still submits work: its grouping is different, even though its projected input is shared. After release, the new plan no longer reads the cache. The uncached, cached, and released hub reports give exactly the same late counts; do not read a throughput or latency improvement from this experiment.",
            "Kế hoạch đã có chỗ đọc bộ nhớ đệm trước khi nhóm công việc đó chạy. Sau bước nạp, mỗi báo cáo vẫn phải chạy việc riêng vì khóa nhóm khác nhau, dù cùng dùng dữ liệu đầu vào đã chọn cột. Sau khi gỡ, kế hoạch mới không còn đọc bộ nhớ đệm. Ba lần chạy theo điểm vẫn cho cùng số đếm giao trễ; lần thử này không cho biết tốc độ hay độ trễ cải thiện bao nhiêu.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "The label cached means the plan includes an in-memory table scan, not that all partitions were resident. On a real cluster, inspect Storage and SQL execution details in the Spark UI. A cached step still has to be recomputed if its blocks are unavailable and Spark can rebuild them from lineage.",
          "Nhãn cached nghĩa là kế hoạch có bước đọc bảng đệm, không chứng minh mọi phân vùng đều nằm sẵn trong bộ nhớ. Trên cụm thật, xem mục Storage và chi tiết thực thi SQL trong Spark UI. Nếu mất khối đã lưu và Spark còn các bước tạo lại, phần bị mất vẫn phải tính lại.",
        )[lang],
        practice: [
          b(
            "Remove the warm count and its output line, but keep persist(). Run again. Which report is now the first action that can populate the shared cache, and which counts should change?",
            "Bỏ lệnh count() ở bước nạp và dòng in kết quả của nó, nhưng giữ persist(). Chạy lại. Báo cáo nào trở thành lệnh thực thi đầu tiên có thể nạp bộ nhớ đệm? Số đếm nào cần thay đổi?",
          ),
          b(
            "The by-hub collect is now that first action. No business count should change. The plan indicator alone cannot tell you when the cache was first populated or what remains resident.",
            "Lệnh collect ở báo cáo by-hub là lệnh thực thi đầu tiên có thể nạp dữ liệu. Không số đếm nghiệp vụ nào cần đổi. Chỉ nhìn dấu hiệu trong kế hoạch chưa biết bộ nhớ đệm được nạp lần đầu lúc nào hoặc còn giữ được bao nhiêu.",
          ),
        ],
        further: b(
          "Read [the PySpark persist reference](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.persist.html) before changing the storage level.",
          "Xem [tài liệu PySpark về persist](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.persist.html) trước khi thử mức lưu trữ khác.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A plan shows InMemoryTableScan before an action. What can you conclude?",
    "Kế hoạch có InMemoryTableScan trước khi chạy lệnh lấy kết quả. Có thể kết luận gì?",
  ),
  [
    b(
      "The plan can use the cache; this alone does not show which partitions are populated.",
      "Kế hoạch có thể dùng bộ nhớ đệm; riêng thông tin này không cho biết phân vùng nào đã được nạp.",
    ),
    b(
      "All partitions have already been read from the file and stored in memory.",
      "Mọi phân vùng đã được đọc từ tệp và lưu vào bộ nhớ.",
    ),
    b(
      "Future grouping reports will not submit any jobs.",
      "Các báo cáo phân nhóm về sau không cần chạy việc nào.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
