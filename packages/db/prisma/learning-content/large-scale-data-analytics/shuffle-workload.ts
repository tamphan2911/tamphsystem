import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const shuffleWorkloadCode = `import json
import os
from urllib.parse import urlsplit
from urllib.request import ProxyHandler, build_opener
from pyspark.sql import SparkSession, functions as F

os.environ["SPARK_LOCAL_IP"] = "127.0.0.1"
spark = (SparkSession.builder.master("local[2]")
         .appName("Measure work at the shuffle boundary")
         .config("spark.ui.enabled", "true").config("spark.ui.port", 0)
         .config("spark.driver.host", "127.0.0.1")
         .config("spark.driver.bindAddress", "127.0.0.1")
         .config("spark.sql.adaptive.enabled", "false")
         .config("spark.sql.shuffle.partitions", 4).getOrCreate())
sc = spark.sparkContext
sc.setLogLevel("ERROR")
port = urlsplit(sc.uiWebUrl).port
local = build_opener(ProxyHandler({}))


def metrics(path):
    with local.open(f"http://127.0.0.1:{port}/api/v1/applications/{sc.applicationId}/{path}", timeout=10) as body:
        return json.load(body)


def summarize(label, frame):
    sc.setJobGroup(label, label)
    report = frame.groupBy("hub").agg(
        F.count("*").alias("dispatches"), F.count("minutes").alias("measured"),
        F.count(F.when(F.col("minutes") <= 6, 1)).alias("on_time"),
    )
    result = sorted((r.hub, r.dispatches, r.measured, r.on_time) for r in report.collect())
    job_ids = sc.statusTracker().getJobIdsForGroup(label)
    stage_ids = {sid for job_id in job_ids for sid in metrics(f"jobs/{job_id}")["stageIds"]}
    stages = [stage for stage in metrics("stages")
              if stage["stageId"] in stage_ids and stage["status"] == "COMPLETE"]
    assert stages, "no completed stages found"
    writes = sum(stage["shuffleWriteRecords"] for stage in stages)
    byte_count = sum(stage["shuffleWriteBytes"] for stage in stages)
    spill = sum(stage["diskBytesSpilled"] for stage in stages)
    return result, writes, byte_count, spill


try:
    source = spark.range(240, numPartitions=4).select(
        F.pmod(F.col("id"), F.lit(4)).alias("hub"),
        F.when(F.col("id") % 5 != 0, F.col("id") % 11).alias("minutes"),
    )
    normal, n_records, n_bytes, n_spill = summarize("direct", source)
    forced, f_records, f_bytes, f_spill = summarize("forced", source.repartition(4, "hub"))
    assert normal == forced
    for name, records, byte_count, spill in [
        ("direct", n_records, n_bytes, n_spill), ("forced", f_records, f_bytes, f_spill),
    ]:
        print(f"{name}:records={records};wrote_bytes={byte_count > 0};disk_spill={spill > 0}")
    comparison = "higher" if f_bytes > n_bytes else "same" if f_bytes == n_bytes else "lower"
    print("forced_shuffle_bytes:" + comparison)
    print(";".join(f"{hub}={total},{measured},{on_time}" for hub, total, measured, on_time in normal))
finally:
    spark.stop()`;

export const shuffleWorkloadOutput = `direct:records=16;wrote_bytes=True;disk_spill=False
forced:records=240;wrote_bytes=True;disk_spill=False
forced_shuffle_bytes:higher
0=60,48,31;1=60,48,31;2=60,48,31;3=60,48,30`;

export const readingShuffleWorkload = note(
  "measure-partial-aggregation-before-shuffle",
  b(
    "Measure what crosses the shuffle boundary",
    "Đo lượng dữ liệu đi qua bước trao đổi",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A direct grouped count can combine records locally before shuffling partial counts. If we explicitly repartition raw rows first, Spark can still produce the same answer but may move many more records. This lab compares the two using local Spark task summaries rather than elapsed time.",
          "Khi nhóm và đếm trực tiếp, Spark có thể gộp dòng tại chỗ rồi mới chuyển các số đếm tạm. Nếu tự phân lại các dòng thô trước, Spark vẫn có thể cho cùng kết quả nhưng phải chuyển nhiều bản ghi hơn. Bài so hai cách qua số liệu theo dõi tác vụ Spark cục bộ, không dùng thời gian chạy để xếp hạng.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run as a fresh process. The script creates 240 dispatches in four input partitions, with four hub keys represented in each. Every fifth duration is unknown; on time means a measured duration of at most six minutes. Group the same rows directly and after repartitioning by hub. Use separate job groups and fetch completed stage aggregates from the Spark monitoring API on loopback only. The fixture runs without retries, speculation or adaptive execution; for a real incident, inspect individual stage attempts before attributing or adding counters.",
            "Chạy trong tiến trình mới. Mã tạo 240 vận đơn trong bốn phân vùng đầu vào; mỗi phân vùng đều có bốn mã điểm. Cứ năm đơn có một đơn thiếu thời gian. Chỉ đơn có số đo không quá sáu phút mới được tính đúng hẹn. Nhóm cùng dữ liệu theo hai cách: nhóm trực tiếp và phân lại theo điểm rồi mới nhóm. Gắn nhãn nhóm công việc riêng, lấy số tổng hợp của các giai đoạn đã xong qua API theo dõi Spark trên máy. Dữ liệu thử chạy không có lượt chạy lại, chạy dự phòng hay AQE; khi xử lý sự cố thật, xem từng lượt chạy giai đoạn trước khi quy kết hoặc cộng các chỉ số.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(shuffleWorkloadCode),
          outputFence(shuffleWorkloadOutput),
          b(
            "The direct query writes 16 shuffle records, one partial per input-partition and hub pair. Repartitioning first writes 240 dispatch rows before the grouped calculation. Both report the same counts for every hub. Bytes grow in this run, but compression and record width mean that their ratio need not equal the record ratio.",
            "Truy vấn trực tiếp ghi 16 bản ghi trao đổi, mỗi cặp phân vùng đầu vào và điểm có một kết quả tạm. Phân lại trước ghi 240 dòng vận đơn rồi mới nhóm. Hai cách cho cùng số đếm ở từng điểm. Số byte tăng trong lần chạy này, nhưng do nén và độ rộng bản ghi, tỷ lệ tăng không nhất thiết bằng tỷ lệ số dòng.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "Writing shuffle data and spilling intermediate state are separate metrics. This run writes shuffle bytes without any recorded disk spill. Positive spill would mean some intermediate processing exceeded its in-memory working space, not that all shuffle bytes were spilled. Preserve the no-spill observation as a result, not a tuning objective for every job.",
          "Ghi dữ liệu trao đổi và ghi tạm dữ liệu trung gian ra đĩa là hai chỉ số khác nhau. Lần chạy này có ghi byte để trao đổi nhưng không ghi nhận phần tràn ra đĩa. Nếu có tràn, một phần dữ liệu trung gian không giữ được trong vùng nhớ làm việc; không phải toàn bộ byte trao đổi đều bị tràn. Không coi kết quả không tràn ở bài này là mục tiêu bắt buộc cho mọi công việc.",
        )[lang],
        practice: [
          b(
            "With the same 240 rows, change the input range to two input partitions. Keep four shuffle partitions. Predict both shuffle record counts and whether any reported delivery count should move.",
            "Giữ nguyên 240 dòng, đổi vùng dữ liệu đầu vào thành hai phân vùng. Giữ bốn phân vùng trao đổi. Dự đoán hai số bản ghi trao đổi và xem có số đếm giao hàng nào phải đổi không.",
          ),
          b(
            "The direct plan now writes eight partial records; the forced plan still writes 240 dispatch records. Report counts do not change. Notice that changing the number of input partitions did not change the requested number of shuffle partitions.",
            "Cách trực tiếp giờ ghi tám bản ghi tạm; cách phân lại trước vẫn ghi 240 dòng vận đơn. Số liệu báo cáo không đổi. Đổi số phân vùng đầu vào không làm đổi số phân vùng trao đổi đã yêu cầu.",
          ),
        ],
        further: b(
          "See [Spark executor task metrics](https://spark.apache.org/docs/3.5.10/monitoring.html#executor-task-metrics) for the difference between records, bytes and spill.",
          "Xem [chỉ số tác vụ Spark](https://spark.apache.org/docs/3.5.10/monitoring.html#executor-task-metrics) để phân biệt số bản ghi, số byte và ghi tràn ra đĩa.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Shuffle bytes were positive and disk spill was zero. What does that show?",
    "Số byte ghi để trao đổi lớn hơn 0, còn số byte ghi tràn ra đĩa bằng 0. Điều đó cho biết gì?",
  ),
  [
    b(
      "The query wrote shuffle data without recorded disk spill.",
      "Truy vấn có ghi dữ liệu trao đổi, nhưng không ghi nhận phần tràn ra đĩa.",
    ),
    b("The shuffle did not occur.", "Không có bước trao đổi."),
    b(
      "All shuffle bytes remained in executor memory throughout.",
      "Mọi byte trao đổi đều nằm trong bộ nhớ tiến trình suốt lần chạy.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
