import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const executionFixture = "execution-batches.csv";

export const executionInput = b(
  `[Download ${executionFixture}](${courseFiles}/${executionFixture}) to the working directory. The 13 synthetic rows each represent one dispatch. The elapsed field is in whole minutes; a blank is unmeasured.`,
  `[Tải ${executionFixture}](${courseFiles}/${executionFixture}) vào thư mục đang làm việc. Tệp mô phỏng có 13 dòng, mỗi dòng là một vận đơn đã điều phối. Thời gian thực tế tính bằng phút nguyên; ô trống nghĩa là chưa có số đo.`,
);

export const executionGrainCode = `from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
import re
from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Delivery grouping grain")
         .config("spark.sql.adaptive.enabled", "false")
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")


def exchange_signature(report):
    text = StringIO()
    with redirect_stdout(text):
        report.explain()
    # Drop generated column IDs; keep hash keys and partition count.
    matches = re.findall(r"Exchange hashpartitioning\\(([^)]+)\\)", text.getvalue())
    if len(matches) != 1:
        raise RuntimeError("expected one hash exchange; inspect the physical plan")
    return ",".join(re.sub(r"#\\d+[A-Za-z]?", "", matches[0]).split(", "))


try:
    source = (spark.read.option("header", True)
              .schema("shipment_id STRING, hub STRING, service STRING, promised_minutes INT, elapsed_minutes INT")
              .csv(Path("execution-batches.csv").resolve().as_uri()))
    for partitions, dimensions in [(2, ["hub"]), (4, ["hub"]), (4, ["hub", "service"])]:
        spark.conf.set("spark.sql.shuffle.partitions", partitions)
        report = source.groupBy(*dimensions).agg(
            F.count("*").alias("dispatches"),
            F.count("elapsed_minutes").alias("measured"),
        )
        signature = exchange_signature(report)
        actual_partitions = report.rdd.getNumPartitions()
        # Do not require a global Spark sort just to display at most eight groups.
        rows = sorted(report.collect(), key=lambda row: tuple(row[key] for key in dimensions))
        print(f"{'+'.join(dimensions)}/{partitions}:exchange={signature};partitions={actual_partitions};groups={len(rows)}")
        print(";".join(f"{'/'.join(row[d] for d in dimensions)}={row.measured}/{row.dispatches}" for row in rows))
finally:
    spark.stop()`;

export const executionGrainOutput = `hub/2:exchange=hub,2;partitions=2;groups=3
EAST=1/3;NORTH=4/5;SOUTH=4/5
hub/4:exchange=hub,4;partitions=4;groups=3
EAST=1/3;NORTH=4/5;SOUTH=4/5
hub+service/4:exchange=hub,service,4;partitions=4;groups=8
EAST/BULK=1/2;EAST/EXPRESS=0/1;NORTH/BULK=1/1;NORTH/EXPRESS=1/2;NORTH/STANDARD=2/2;SOUTH/BULK=1/1;SOUTH/EXPRESS=2/2;SOUTH/STANDARD=1/2`;

export const readingExecutionGrain = note(
  "compare-shuffle-keys-and-partitions",
  b(
    "Change the grouping key, then read the shuffle",
    "Đổi khóa nhóm rồi đọc bước trao đổi dữ liệu",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Dispatch asks whether adding service to a hub report is merely a settings change. Compare three experiments: hub with two shuffle partitions, hub with four, and hub plus service with four. Separate the question the report answers from how Spark distributes the work.",
          "Nhóm điều phối muốn biết thêm loại dịch vụ vào báo cáo theo điểm có phải chỉ đổi cấu hình không. So ba lần chạy: nhóm theo điểm với hai phân vùng trao đổi, vẫn nhóm theo điểm với bốn phân vùng, rồi nhóm theo cả điểm lẫn dịch vụ với bốn phân vùng. Phân biệt báo cáo đang trả lời câu hỏi nào với cách Spark chia việc.",
        )[lang],
        method: [
          localSparkSetup[lang],
          executionInput[lang],
          b(
            "Use total and measured counts instead of averaging coverage percentages. Keep Spark's adaptive execution off so the requested partition count remains observable in this small experiment. Capture explain() output and keep just the keys and count from its hash Exchange. If explaining a different Spark release or job, inspect the plan rather than treating its text as a portable API. The Spark rows are collected only after aggregation.",
            "Giữ cả tổng số đơn và số có số đo thay vì lấy trung bình tỷ lệ có số đo. Tắt thực thi thích ứng trong lần thử nhỏ này để nhìn được số phân vùng đã yêu cầu. Lấy kết quả explain() và chỉ giữ khóa cùng số phân vùng ở bước Exchange theo hàm băm. Với bản Spark hay công việc khác, hãy đọc kế hoạch thay vì coi chuỗi văn bản là API ổn định. Chỉ đưa dòng về máy điều phối sau khi đã tổng hợp.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(executionGrainCode),
          outputFence(executionGrainOutput),
          b(
            "Increasing two partitions to four keeps the hub totals unchanged. It does not create new hub keys or guarantee that every partition is busy. Adding service changes both the report grain and the hash key. NORTH's EXPRESS 1/2, STANDARD 2/2 and BULK 1/1 add to 4/5 only if you sum the two sets of counts separately. EAST does not have a STANDARD row, but its measured-zero EXPRESS row exists.",
            "Tăng từ hai lên bốn phân vùng không đổi số đếm theo điểm. Việc này không sinh thêm khóa điểm và không bảo đảm mọi phân vùng đều có việc. Thêm dịch vụ làm đổi cả đơn vị của mỗi dòng lẫn khóa dùng để phân chia dữ liệu. Ở NORTH, EXPRESS 1/2, STANDARD 2/2 và BULK 1/1 ra 4/5 khi cộng riêng các tử số và các mẫu số. EAST không có dòng STANDARD; dòng EXPRESS vẫn tồn tại dù số đơn có số đo bằng 0.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "With adaptive execution enabled, Spark can coalesce post-shuffle partitions. The requested count, the number of groups, and the actual post-shuffle partition count are different quantities. A tiny local example cannot rank production settings.",
          "Khi bật thực thi thích ứng, Spark có thể gộp phân vùng sau bước trao đổi. Số phân vùng yêu cầu, số nhóm kết quả và số phân vùng thực tế sau trao đổi là ba đại lượng khác nhau. Lần thử nhỏ trên máy không đủ để chọn cấu hình cho cụm thật.",
        )[lang],
        practice: [
          b(
            'Change the last dimensions from ["hub", "service"] to ["service"]. Predict the number of groups and their measured/total counts. Run the modified code; check that total dispatches and measurements still agree across both grains.',
            'Đổi danh sách khóa ở lần chạy cuối từ ["hub", "service"] thành ["service"]. Dự đoán số nhóm và tỷ lệ số có số đo trên tổng số của từng nhóm. Chạy mã đã sửa rồi kiểm tra hai cách nhóm vẫn cho cùng tổng đơn và tổng số đo.',
          ),
          b(
            "There are three groups: BULK 3/4, EXPRESS 3/5 and STANDARD 3/4. Both grains retain 9 measured out of 13. The exchange uses service and four requested partitions.",
            "Có ba nhóm: BULK 3/4, EXPRESS 3/5 và STANDARD 3/4. Cả hai cách nhóm vẫn có 9 đơn có số đo trong tổng số 13. Bước Exchange dùng khóa service và bốn phân vùng yêu cầu.",
          ),
        ],
        further: b(
          "Read [Spark's notes on shuffle partition tuning](https://spark.apache.org/docs/3.5.10/sql-performance-tuning.html#other-configuration-options) alongside the three plan signatures.",
          "Đối chiếu ba dòng tóm tắt kế hoạch với [tài liệu Spark về số phân vùng trao đổi](https://spark.apache.org/docs/3.5.10/sql-performance-tuning.html#other-configuration-options).",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which change alters the result from one row per hub to one row per hub and service?",
    "Thay đổi nào chuyển kết quả từ mỗi điểm một dòng sang mỗi cặp điểm và dịch vụ một dòng?",
  ),
  [
    b("Add service to the grouping keys.", "Thêm service vào khóa nhóm."),
    b(
      "Raise shuffle partitions from two to four.",
      "Tăng số phân vùng trao đổi từ hai lên bốn.",
    ),
    b(
      "Move the same file to a different directory.",
      "Chuyển cùng tệp sang thư mục khác.",
    ),
  ],
  { correct: 0, minutes: 32 },
);
