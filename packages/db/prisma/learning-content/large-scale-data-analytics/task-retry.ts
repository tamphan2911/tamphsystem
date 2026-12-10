import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const taskRetryCode = `import json
import os
from urllib.parse import urlsplit
from urllib.request import ProxyHandler, build_opener
from pyspark import TaskContext
from pyspark.sql import SparkSession

# Run as a fresh local process so this controls the new JVM's UI bind address.
os.environ["SPARK_LOCAL_IP"] = "127.0.0.1"


def summarize(dispatches):
    context = TaskContext.get()
    partition = context.partitionId()
    attempt = context.attemptNumber()
    rows = list(dispatches)
    if partition == 1 and attempt == 0:
        raise RuntimeError("intentional training failure after reading partition 1")
    measured = [minutes for minutes in rows if minutes is not None]
    return iter([(partition, attempt, len(rows), len(measured),
                  sum(minutes <= 6 for minutes in measured))])


spark = (SparkSession.builder.master("local[2,2]")
         .appName("Recover a partition without counting twice")
         .config("spark.ui.enabled", "true")
         .config("spark.ui.port", 0)
         .config("spark.driver.host", "127.0.0.1")
         .config("spark.driver.bindAddress", "127.0.0.1")
         .config("spark.speculation", "false").getOrCreate())
sc = spark.sparkContext
sc.setLogLevel("ERROR")


def read_metrics(path):
    port = urlsplit(sc.uiWebUrl).port
    local = build_opener(ProxyHandler({}))
    with local.open(f"http://127.0.0.1:{port}/api/v1/applications/{sc.applicationId}/{path}", timeout=10) as data:
        return json.load(data)


try:
    dispatches = [5, None, 9, 4, None, 8, 6, 7, 0]
    results = sorted(sc.parallelize(dispatches, 3).mapPartitions(summarize).collect())
    stage, = read_metrics("stages")
    attempts = read_metrics(f"stages/{stage['stageId']}/{stage['attemptId']}/taskList")
    finished = []
    for task in attempts:
        finished.append((task["index"], task["attempt"], task["status"]))
    for pid, attempt, status in sorted(finished):
        print(f"attempt:{pid}.{attempt}={status}")
    for pid, attempt, total, measured, on_time in results:
        print(f"result:{pid}.{attempt}={total},{measured},{on_time}")
    final = tuple(map(sum, zip(*(row[2:] for row in results))))
    observed = [x for x in dispatches if x is not None]
    assert final == (len(dispatches), len(observed), sum(x <= 6 for x in observed))
    print("report:" + ",".join(map(str, final)))
finally:
    spark.stop()`;

export const taskRetryOutput = `attempt:0.0=SUCCESS
attempt:1.0=FAILED
attempt:1.1=SUCCESS
attempt:2.0=SUCCESS
result:0.0=3,2,1
result:1.1=3,2,1
result:2.0=3,3,2
report:9,7,4`;

export const readingTaskRetry = note(
  "trace-a-retried-spark-task",
  b(
    "Follow a failed attempt and its successful retry",
    "Theo dõi lần chạy lỗi và lần chạy lại thành công",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A partition can be processed more than once. Keep a record of attempts for monitoring but count one accepted result for each logical partition. This local lab deliberately fails one Python task once; it demonstrates retry and recomputation, not the loss of a machine, stored blocks, or a network connection.",
          "Một phân vùng có thể được xử lý nhiều lần. Giữ các lần chạy để theo dõi, nhưng chỉ tính một kết quả được chấp nhận cho mỗi phân vùng logic. Bài cục bộ cố tình làm một tác vụ Python lỗi một lần để thấy việc chạy và tính lại, không mô phỏng mất máy, khối lưu trữ hay kết nối mạng.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run in a fresh process; no download is needed. The lab generates nine durations (minutes, with None when unmeasured). With local[2,2], two threads can run tasks and a task can fail once before a second failure aborts the job. Partition 1 reads its rows and then throws on attempt 0. Other partitions return one summary each. Inspect the single stage's task list using Spark's monitoring API, bound to 127.0.0.1 with an automatically chosen port. An intentional exception in stderr is expected; the compact report below is stdout.",
            "Chạy trong tiến trình mới, không cần tải tệp. Bài có chín thời gian tính bằng phút; None nghĩa là chưa đo. Cấu hình local[2,2] cho chạy hai luồng tác vụ; một tác vụ có thể lỗi một lần, nếu lần hai vẫn lỗi thì công việc bị hủy. Phân vùng 1 đọc các dòng rồi chủ động báo lỗi ở lần 0. Các phân vùng khác trả mỗi nơi một bảng đếm. Dùng API theo dõi của Spark để xem tác vụ trong giai đoạn duy nhất. API chỉ chạy trên 127.0.0.1 và tự chọn cổng. Thông báo lỗi chủ động xuất hiện ở stderr; bảng gọn dưới đây là stdout.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(taskRetryCode),
          outputFence(taskRetryOutput),
          b(
            "Partition 1 has two terminal events but the collected result includes only attempt 1. The report has nine total, seven measured and four measured at or below six minutes. Spark protects its own returned result in this example. If worker code had appended to an outside database before failing, that write would not necessarily be undone by Spark.",
            "Phân vùng 1 có hai sự kiện kết thúc, nhưng kết quả trả về chỉ có lần 1. Báo cáo có chín đơn, bảy đơn có số đo và bốn đơn giao trong tối đa sáu phút. Trong bài này Spark kiểm soát kết quả nó trả về. Nếu tác vụ đã ghi thêm vào cơ sở dữ liệu bên ngoài rồi mới lỗi, Spark không nhất thiết hoàn tác được lượt ghi đó.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "In a real log, include the stage ID and stage attempt ID when identifying a particular attempt; partition numbers can recur across stages. For outside writes, design a stable business key and a committed-output protocol or other idempotent operation. An attempt number is a diagnostic, not the key for a shipment.",
          "Trong nhật ký thật, dùng cả mã giai đoạn và mã lần chạy giai đoạn để nhận diện một lượt chạy; mã phân vùng có thể lặp giữa các giai đoạn. Khi ghi ra ngoài, cần khóa nghiệp vụ ổn định và cách xác nhận đầu ra đã ghi, hoặc thao tác chạy lại không phát sinh tác dụng phụ. Số lần chạy dùng để theo dõi, không phải mã vận đơn.",
        )[lang],
        practice: [
          b(
            "Change the failure condition to partition == 2 and attempt == 0. Rerun in a fresh process. Which result line changes its attempt number? What must stay unchanged?",
            "Đổi điều kiện lỗi sang partition == 2 and attempt == 0. Chạy lại trong tiến trình mới. Dòng kết quả nào đổi số lần chạy? Phần nào bắt buộc giữ nguyên?",
          ),
          b(
            "Partition 1 returns 1.0 and partition 2 returns 2.1. The final 9,7,4 is unchanged. In a separate thought experiment, if every attempt failed, there would be no successful result to include; do not record such a partition as zero.",
            "Phân vùng 1 trả 1.0, phân vùng 2 trả 2.1. Kết quả cuối 9,7,4 không đổi. Nếu mọi lần đều lỗi, sẽ không có kết quả thành công để đưa vào; không được thay phân vùng đó bằng số 0.",
          ),
        ],
        further: b(
          "Read [TaskContext.attemptNumber](https://spark.apache.org/docs/3.5.10/api/python/reference/api/pyspark.TaskContext.attemptNumber.html) and [Spark master URL options](https://spark.apache.org/docs/3.5.10/submitting-applications.html#master-urls) when interpreting the retry configuration.",
          "Xem [TaskContext.attemptNumber](https://spark.apache.org/docs/3.5.10/api/python/reference/api/pyspark.TaskContext.attemptNumber.html) và [các tùy chọn địa chỉ master của Spark](https://spark.apache.org/docs/3.5.10/submitting-applications.html#master-urls) để hiểu cấu hình chạy lại.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why does the report not include a second set of rows for partition 1?",
    "Vì sao báo cáo không tính hai lượt dòng cho phân vùng 1?",
  ),
  [
    b(
      "The first attempt failed and only the accepted retry returned a result.",
      "Lần đầu lỗi; chỉ lần chạy lại được chấp nhận mới trả kết quả.",
    ),
    b(
      "Spark changes the business keys when a task fails.",
      "Spark đổi khóa nghiệp vụ khi tác vụ lỗi.",
    ),
    b(
      "All local Spark tasks are guaranteed to execute exactly once.",
      "Mọi tác vụ Spark cục bộ chắc chắn chỉ chạy đúng một lần.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
