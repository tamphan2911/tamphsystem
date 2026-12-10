import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const lineageCheckpointCode = `from collections import Counter
from pyspark.sql import SparkSession

spark = (SparkSession.builder.master("local[2]")
         .appName("Inspect Spark lineage and local checkpoints")
         .config("spark.ui.enabled", "false").getOrCreate())
sc = spark.sparkContext
sc.setLogLevel("ERROR")

def flags(rdd):
    lineage = rdd.toDebugString().decode()
    return (f"original_parent={'ParallelCollectionRDD' in lineage};"
            f"local_parent={'LocalCheckpointRDD' in lineage};"
            f"materialized={rdd.isCheckpointed()}")

try:
    dispatches = [("N", 2), ("N", None), ("N", 8), ("S", 0), ("S", 6), ("S", 10)]
    base = sc.parallelize(dispatches, 2)
    measured = base.filter(lambda row: row[1] is not None)
    on_time = lambda row: row[1] <= 6
    # Cache and local-checkpoint different derived RDDs of the same input.
    cached = measured.filter(on_time).persist()
    checkpointed = measured.filter(on_time)
    checkpointed.localCheckpoint()
    print("cached_before:" + flags(cached))
    a = sorted(Counter(hub for hub, _ in cached.collect()).items())
    print("cached_after:" + flags(cached))
    cached.unpersist(blocking=True)
    recomputed = sorted(Counter(hub for hub, _ in cached.collect()).items())
    print("after_release_same:" + str(recomputed == a))

    print("local_before:" + flags(checkpointed))
    b = sorted(Counter(hub for hub, _ in checkpointed.collect()).items())
    print("local_after:" + flags(checkpointed))
    print("durable_path:" + str(checkpointed.getCheckpointFile()))
    assert a == b
    print("report:" + ",".join(f"{hub}={count}" for hub, count in b))
finally:
    spark.stop()`;

export const lineageCheckpointOutput = `cached_before:original_parent=True;local_parent=False;materialized=False
cached_after:original_parent=True;local_parent=False;materialized=False
after_release_same:True
local_before:original_parent=True;local_parent=False;materialized=False
local_after:original_parent=False;local_parent=True;materialized=True
durable_path:None
report:N=1,S=2`;

export const readingLineageCheckpoint = note(
  "distinguish-lineage-cache-and-local-checkpoint",
  b(
    "Read Spark lineage before relying on a checkpoint",
    "Xem quan hệ phụ thuộc của Spark trước khi dựa vào checkpoint",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Spark can recompute cached data from its parent transformations. A local checkpoint can replace that dependency chain after an action, but it stores blocks on executors rather than providing a durable published report. Compare what remains available if Spark no longer has the saved result.",
          "Spark có thể tính lại dữ liệu đệm từ các bước biến đổi trước đó. Sau một lệnh thực thi, checkpoint cục bộ có thể thay chuỗi phụ thuộc đó bằng các khối lưu ở tiến trình thực thi, nhưng không tạo ra báo cáo đã công bố và lưu bền vững. Hãy xem điều gì còn dùng được nếu Spark không còn kết quả đã lưu.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Use the embedded six dispatches. None is unmeasured and 0 is a valid duration. Derive the same on-time RDD twice. Cache one and mark the other for local checkpointing. Inspect the lineage flags before and after an action changes the state. For the cached branch, release storage and repeat the query to verify recomputation from unchanged input. Use collect only because this is a six-row example.",
            "Dùng sáu vận đơn có sẵn. None là chưa đo, còn 0 là số đo hợp lệ. Tạo cùng một RDD các đơn đúng hẹn theo hai nhánh: lưu đệm một nhánh, đánh dấu tạo checkpoint cục bộ cho nhánh kia. Xem các cờ phụ thuộc trước và sau khi lệnh lấy kết quả làm đổi trạng thái. Với nhánh lưu đệm, giải phóng bộ nhớ rồi chạy lại để kiểm tra Spark tính lại từ nguồn không đổi. Chỉ dùng collect vì ví dụ có sáu dòng.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(lineageCheckpointCode),
          outputFence(lineageCheckpointOutput),
          b(
            "The cache keeps the original parent and reruns correctly after release. After the other branch is materialized, the debug output shows a local checkpoint parent instead. A local checkpoint is materialized without a durable checkpoint file path. Do not release its blocks and assume Spark can still go back to the original parent.",
            "Nhánh lưu đệm giữ RDD nguồn và vẫn cho kết quả đúng khi chạy lại sau lúc giải phóng. Nhánh kia sau khi chạy có checkpoint cục bộ thay vị trí RDD nguồn trong thông tin gỡ lỗi. Checkpoint đã tạo nhưng không có đường dẫn tệp bền vững. Đừng xóa các khối đã lưu rồi mặc định Spark còn quay về RDD nguồn.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "A reliable RDD checkpoint uses a configured fault-tolerant filesystem. It still is not an application-level commit of a report and its manifest. The lineage text is a diagnostic for the pinned Spark version, not a durable file format.",
          "Checkpoint tin cậy của RDD dùng hệ tệp có khả năng chịu lỗi đã được cấu hình. Nó vẫn không thay cho bước công bố báo cáo và danh mục tệp ở cấp ứng dụng. Văn bản phụ thuộc chỉ dùng chẩn đoán với phiên bản Spark của bài, không phải định dạng lưu bền vững.",
        )[lang],
        practice: [
          b(
            "Change the condition to strictly below six minutes. Predict the hub counts and which lineage flags should change, then rerun.",
            "Đổi điều kiện thành dưới sáu phút, không kể đúng sáu. Dự đoán số đếm theo điểm và cờ phụ thuộc nào có thể đổi rồi chạy lại.",
          ),
          b(
            "The report becomes N=1,S=1. The state transitions stay the same: changing a business predicate is separate from changing how Spark keeps or recovers intermediate data.",
            "Báo cáo thành N=1,S=1. Các bước đổi trạng thái vẫn như cũ: đổi điều kiện nghiệp vụ không phải đổi cách Spark giữ hoặc khôi phục dữ liệu trung gian.",
          ),
        ],
        further: b(
          "Read [RDD.localCheckpoint](https://spark.apache.org/docs/3.5.10/api/python/reference/api/pyspark.RDD.localCheckpoint.html) and compare it with [RDD persistence](https://spark.apache.org/docs/3.5.10/rdd-programming-guide.html#rdd-persistence).",
          "Xem [RDD.localCheckpoint](https://spark.apache.org/docs/3.5.10/api/python/reference/api/pyspark.RDD.localCheckpoint.html) rồi đối chiếu với [lưu đệm RDD](https://spark.apache.org/docs/3.5.10/rdd-programming-guide.html#rdd-persistence).",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why should you not treat a materialized local checkpoint as a published report?",
    "Vì sao checkpoint cục bộ đã tạo không thể coi là báo cáo đã công bố?",
  ),
  [
    b(
      "It replaces dependencies with executor-local blocks but does not commit a durable version for readers.",
      "Nó thay phụ thuộc bằng khối cục bộ nhưng không công bố phiên bản bền vững cho người đọc.",
    ),
    b(
      "It makes business counts become percentages.",
      "Nó chuyển số đếm nghiệp vụ thành tỷ lệ phần trăm.",
    ),
    b(
      "It automatically updates the report manifest on every action.",
      "Nó tự cập nhật danh mục báo cáo mỗi lần thực thi.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
