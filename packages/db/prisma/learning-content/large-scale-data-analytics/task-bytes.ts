import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const taskBytesCode = `import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
from urllib.request import ProxyHandler, build_opener
from pyspark.sql import SparkSession

os.environ["SPARK_LOCAL_IP"] = "127.0.0.1"

with TemporaryDirectory() as directory:
    base = Path(directory)
    source = base / "dispatches"
    source.mkdir()
    for name, width in [("small", 8), ("large", 800)]:
        lines = [f"{name}-{i:02d},{'A' * width}\\n" for i in range(12)]
        (source / f"{name}.txt").write_bytes("".join(lines).encode("ascii"))
    spark = (SparkSession.builder.master("local[2]")
             .appName("Compare source bytes and row counts")
             .config("spark.ui.enabled", "true")
             .config("spark.ui.port", 0)
             .config("spark.driver.host", "127.0.0.1")
             .config("spark.driver.bindAddress", "127.0.0.1")
             .config("spark.sql.files.openCostInBytes", 16384)
             .config("spark.sql.files.maxPartitionBytes", 16384).getOrCreate())
    sc = spark.sparkContext
    sc.setLogLevel("ERROR")

    def read_metrics(path):
        port = urlsplit(sc.uiWebUrl).port
        local = build_opener(ProxyHandler({}))
        with local.open(f"http://127.0.0.1:{port}/api/v1/applications/{sc.applicationId}/{path}", timeout=10) as data:
            return json.load(data)

    try:
        # Read both files, but collect only the small grouped result.
        paths = [path.as_uri() for path in sorted(source.glob("*.txt"))]
        query = spark.read.text(paths)
        grouped = query.selectExpr("substring_index(value, '-', 1) AS batch").groupBy("batch").count()
        report = sorted((row.batch, row["count"]) for row in grouped.collect())
        read_tasks = []
        for stage in read_metrics("stages"):
            tasks = read_metrics(f"stages/{stage['stageId']}/{stage['attemptId']}/taskList")
            for task in tasks:
                metrics = (task.get("taskMetrics") or {}).get("inputMetrics", {})
                if task["status"] == "SUCCESS" and metrics.get("recordsRead", 0) > 0:
                    read_tasks.append((metrics["bytesRead"], metrics["recordsRead"]))
    finally:
        spark.stop()

    expected = sorted((path.stat().st_size, 12) for path in source.glob("*.txt"))
    assert sorted(read_tasks) == expected
    assert report == [("large", 12), ("small", 12)]
    for byte_count, records in sorted(read_tasks):
        print(f"read:rows={records},bytes={byte_count}")
    print("report:" + ",".join(f"{batch}={count}" for batch, count in report))`;

export const taskBytesOutput = `read:rows=12,bytes=216
read:rows=12,bytes=9720
report:large=12,small=12`;

export const readingTaskBytes = note(
  "compare-source-rows-and-task-bytes",
  b(
    "Look beyond row counts when comparing Spark tasks",
    "Khi so tác vụ Spark, đừng chỉ nhìn số dòng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Two tasks can read the same number of dispatch records but handle very different payload sizes. Compare records read with input bytes using actual task-end metrics. Those are read metrics, not shuffle bytes, memory consumption, or a measurement of network cost.",
          "Hai tác vụ có thể đọc số vận đơn bằng nhau nhưng dung lượng nội dung chênh lệch lớn. So số bản ghi với số byte đầu vào từ chỉ số khi tác vụ kết thúc. Đây là chỉ số đọc nguồn, không phải số byte trao đổi, mức dùng bộ nhớ hay chi phí mạng.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "No download is needed. The lab creates two uncompressed ASCII text files in a temporary directory. Each has 12 rows; one attaches 8 characters and the other 800. The open-cost and split-size settings make this small lab use one scan task per file; they are not tuning recommendations. After collecting two grouped counts, use the monitoring API on 127.0.0.1 to inspect successful tasks with positive recordsRead. For these plain local files, verify bytes against file sizes rather than assuming the two measures match.",
            "Không cần tải tệp. Bài tạo hai tệp văn bản ASCII không nén trong thư mục tạm. Mỗi tệp có 12 dòng; phần dữ liệu kèm theo dài 8 ký tự ở tệp này và 800 ở tệp kia. Cấu hình chi phí mở và cỡ phần đọc để lần thử nhỏ này có một tác vụ đọc mỗi tệp, không phải khuyến nghị tối ưu. Sau khi lấy về hai số đếm đã nhóm, dùng API theo dõi trên 127.0.0.1 để xem tác vụ thành công có recordsRead dương. Với hai tệp thường trên máy, đối chiếu số byte đọc với kích thước tệp thay vì mặc định hai số phải bằng nhau.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(taskBytesCode),
          outputFence(taskBytesOutput),
          b(
            "The larger task reads 9,720 bytes against 216, or 45 times as many bytes, even though both read 12 records. Size includes the ID, delimiter and newline, not just the repeated characters. A task with zero source records read may still do other work; the diagnostic deliberately selects only scan tasks relevant to this question.",
            "Tác vụ lớn đọc 9.720 byte so với 216 byte, tức gấp 45 lần, dù cả hai đều đọc 12 bản ghi. Kích thước có cả mã, dấu phân cách và ký tự xuống dòng, không chỉ phần ký tự lặp. Tác vụ không đọc bản ghi từ nguồn vẫn có thể làm việc khác; bảng chỉ chọn các tác vụ đọc liên quan đến câu hỏi này.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "On a real job, compare like-for-like within the same stage and use accepted attempts for result accounting. Review shuffle read, spill and task duration separately. File compression and column pruning can change the relationship between on-disk size and bytes read; do not generalize the equality in this lab.",
          "Khi chạy thật, so các tác vụ cùng giai đoạn và chỉ tính kết quả từ lượt chạy được chấp nhận. Xem riêng lượng đọc sau trao đổi, lượng phải ghi tạm ra đĩa và thời gian tác vụ. Nén tệp và bỏ qua cột không cần có thể làm số byte đọc khác kích thước trên đĩa; không áp dụng kết quả bằng nhau của bài này cho mọi trường hợp.",
        )[lang],
        practice: [
          b(
            "Change only the large width from 800 to 400. Predict the large file size, then rerun and verify both task rows still agree.",
            "Chỉ đổi chiều dài phần dữ liệu của tệp lớn từ 800 thành 400. Dự đoán kích thước tệp lớn rồi chạy lại để kiểm tra mỗi tác vụ vẫn đọc cùng số dòng.",
          ),
          b(
            "Each large row now has 410 bytes, so the large task reads 4,920 bytes in the same 12 records. The grouped report is unchanged. Identical results do not establish that two runs required identical work.",
            "Mỗi dòng của tệp lớn giờ có 410 byte, nên tác vụ đọc 4.920 byte trong cùng 12 bản ghi. Bảng nhóm không đổi. Kết quả giống nhau không có nghĩa hai lần chạy tốn cùng lượng công việc.",
          ),
        ],
        further: b(
          "See [Spark's task metrics guide](https://spark.apache.org/docs/3.5.10/monitoring.html#executor-task-metrics) for distinctions between input, shuffle and disk spill.",
          "Xem [tài liệu Spark về chỉ số tác vụ](https://spark.apache.org/docs/3.5.10/monitoring.html#executor-task-metrics) để phân biệt đọc đầu vào, trao đổi và ghi tạm ra đĩa.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Two scan tasks read 12 rows each. One reads 45 times as many bytes. What can you conclude?",
    "Hai tác vụ đọc cùng 12 dòng, nhưng một tác vụ đọc số byte gấp 45 lần. Có thể kết luận gì?",
  ),
  [
    b(
      "Their source input sizes differ; inspect duration and other metrics before explaining runtime.",
      "Dung lượng đầu vào khác nhau; cần xem thời gian và các chỉ số khác trước khi giải thích tốc độ.",
    ),
    b(
      "Both tasks must have the same amount of work because rows are equal.",
      "Hai tác vụ chắc chắn tốn công như nhau vì số dòng bằng nhau.",
    ),
    b(
      "The larger task used 45 times as much network bandwidth.",
      "Tác vụ lớn dùng băng thông mạng gấp 45 lần.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
