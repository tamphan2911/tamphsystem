import { note, bilingual } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const localSparkSetup = b(
  "Run on your computer using Python 3.12, Java 17 and PySpark 3.5.10. In an isolated Python environment install with `python -m pip install pyspark==3.5.10`. Confirm `java -version` points to Java 17 (set `JAVA_HOME` to the JDK directory if needed). This exercise does not require a cluster or a cloud account.",
  "Chạy trên máy với Python 3.12, Java 17 và PySpark 3.5.10. Trong môi trường Python riêng, cài bằng `python -m pip install pyspark==3.5.10`. Dùng `java -version` kiểm tra máy đang dùng Java 17; nếu cần đặt `JAVA_HOME` trỏ đến thư mục JDK. Bài này không cần cụm máy hay tài khoản đám mây.",
);

export const planCode = `from pathlib import Path
from pyspark.sql import SparkSession, functions as F

spark = (
    SparkSession.builder.master("local[2]")
    .appName("Shipment stage comparison")
    .config("spark.sql.shuffle.partitions", 4)
    .config("spark.sql.adaptive.enabled", "false")
    .config("spark.ui.enabled", "false")
    .getOrCreate()
)
spark.sparkContext.setLogLevel("ERROR")
try:
    rows = spark.read.option("header", True).schema(
        "shipment_id STRING, hub STRING, service STRING, promised_hours INT, elapsed_hours INT"
    ).csv(Path("shipments.csv").resolve().as_uri())
    report = (
        rows.filter(F.col("elapsed_hours").isNotNull())
        .groupBy("hub").agg(F.count("*").alias("measured"))
        .orderBy("hub")
    )
    report.explain()
    for row in report.collect():
        print(f"{row.hub}:{row.measured}")
finally:
    spark.stop()`;
export const planOutput = "NORTH:3\nSOUTH:3";

export const readingPlan = note(
  "explain-before-running",
  b(
    "Read the plan before collecting a hub summary",
    "Đọc kế hoạch thực thi trước khi lấy bảng theo điểm trung chuyển",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The operations team already has a small local baseline. It wants the same count for many months of shipments, where reading all events into the notebook is not practical. Spark's driver builds a plan and coordinates tasks; executors process work assigned to partitions. Local mode runs on one computer and can prove logical results but cannot measure distributed network behavior.",
          "Nhóm vận hành đã có kết quả đối chiếu từ tệp nhỏ. Họ muốn tính cùng chỉ tiêu cho nhiều tháng vận đơn, khi không thể đọc hết sự kiện vào notebook. Trong Spark, bộ điều phối lập kế hoạch và phân công tác vụ; tiến trình thực thi xử lý dữ liệu theo phân vùng được giao. Chạy cục bộ trên một máy kiểm tra được kết quả logic, nhưng không đo được điều gì xảy ra trên mạng của một cụm thật.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `[Download shipments.csv](${courseFiles}/shipments.csv) into the working directory. A filter can remove a row without comparing it with other rows. Grouping the remaining rows by hub requires bringing partial counts with matching keys together. Read the physical plan from the scan upward. In this configuration, look for an Exchange keyed on hub before the final aggregate. The sort may add another exchange. Call collect only for the small final summary.`,
            `[Tải shipments.csv](${courseFiles}/shipments.csv) vào thư mục đang làm việc. Bộ lọc có thể bỏ một dòng mà không cần so với các dòng khác. Khi nhóm các dòng còn lại theo điểm trung chuyển, Spark phải gộp các số đếm tạm thời cùng khóa. Đọc kế hoạch vật lý từ bước đọc tệp lên trên. Với cấu hình này, tìm bước Exchange theo khóa hub trước lần tổng hợp cuối. Sắp xếp có thể cần thêm một lần chuyển dữ liệu. Chỉ dùng collect cho bảng tổng hợp nhỏ.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "The filter removes the two rows with missing elapsed hours. The grouped result has two rows and six total measured shipments. Spark prints the plan first and the stable result below it. Exact stage and operator IDs can vary. Disabling adaptive execution here keeps the example easier to inspect; it is not a tuning recommendation.",
            "Bộ lọc bỏ hai dòng thiếu thời gian thực tế. Bảng nhóm có hai dòng và tổng sáu vận đơn có số đo. Spark in kế hoạch trước, rồi in kết quả ổn định bên dưới. Mã giai đoạn hay toán tử có thể khác. Bài tắt tối ưu thích ứng để dễ quan sát, không phải khuyến nghị cấu hình.",
          )[lang],
          pythonFence(planCode),
          outputFence(planOutput),
        ].join("\n\n"),
        variationHeading: b(
          "One large partition does not prove there is no shuffle",
          "Một phân vùng lớn không có nghĩa là không còn trao đổi dữ liệu",
        ),
        variation: [
          b(
            "A plan can contain an Exchange even when the example starts from one small input file. File count, input partitions, and shuffle partitions describe different stages. Inspect where the data is redistributed. Never rank cluster settings by timing this eight-row sample.",
            "Kế hoạch vẫn có thể có bước Exchange dù ban đầu chỉ đọc một tệp nhỏ. Số tệp, số phân vùng đầu vào và số phân vùng khi trao đổi dữ liệu nói về các giai đoạn khác nhau. Hãy xem dữ liệu được phân lại ở đâu. Không dùng thời gian chạy tám dòng để xếp hạng cấu hình cụm.",
          )[lang],
          b(
            "In a larger job, check whether rows or partial results are distributed unevenly. For example, if a task receives 8,000 of the 10,000 records exchanged and takes much longer than its peers, compare the input per task and check key frequencies before changing the configuration. One heavily used key can send disproportionate work to a single task. Low average task time can hide that bottleneck. In a workload that writes a large detailed result, keep the output in distributed storage and collect only aggregates sized for the driver.",
            "Với công việc lớn hơn, hãy xem các dòng hoặc kết quả tạm có được chia đều không. Chẳng hạn, nếu một tác vụ nhận 8.000 trong 10.000 bản ghi trao đổi và chạy lâu hơn hẳn các tác vụ khác, hãy so lượng dữ liệu từng tác vụ nhận rồi kiểm tra tần suất các khóa trước khi đổi cấu hình. Một khóa xuất hiện quá nhiều có thể dồn công việc về một tác vụ. Thời gian trung bình thấp có thể che mất chỗ nghẽn đó. Nếu cần kết quả chi tiết lớn, ghi kết quả vào kho phân tán và chỉ lấy về driver bảng tổng hợp đủ nhỏ.",
          )[lang],
        ].join("\n\n"),
        practice: [
          b(
            "Change the filter to select measured shipments with elapsed hours strictly above promised hours. Rerun the report. How do the counts and the need to group change?",
            "Đổi bộ lọc để lấy vận đơn có số đo và thời gian thực tế lớn hơn thời gian cam kết. Chạy lại. Số đếm và nhu cầu phân nhóm đổi thế nào?",
          ),
          b(
            "NORTH and SOUTH each have one measured late shipment. The filter changes which rows enter the grouping; it does not remove the reason for combining records with matching hub keys. An exactly-on-time delivery is not late.",
            "NORTH và SOUTH mỗi điểm có một đơn đo được là giao trễ. Bộ lọc đổi các dòng đi vào nhóm chứ không loại bỏ việc gộp các bản ghi cùng mã điểm trung chuyển. Đơn giao đúng bằng thời gian cam kết không trễ.",
          ),
        ],
        further: b(
          "Source: [PySpark DataFrame.explain](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.explain.html). Compare the default physical output with the formatted plan.",
          "Source (tiếng Anh): [PySpark DataFrame.explain](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.explain.html). So phần kế hoạch vật lý mặc định với kiểu trình bày có định dạng.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What makes the hub summary a reasonable object to collect?",
    "Vì sao bảng theo điểm trung chuyển là đối tượng phù hợp để dùng collect?",
  ),
  [
    b(
      "The driver receives a small grouped result rather than the full shipment table.",
      "Bộ điều phối chỉ nhận bảng tổng hợp nhỏ, không nhận toàn bộ bảng vận đơn.",
    ),
    b(
      "collect guarantees a heap-size limit regardless of result size.",
      "collect luôn giới hạn bộ nhớ dù kết quả lớn đến đâu.",
    ),
    b(
      "Running the code locally proves the design scales to any cluster.",
      "Chạy cục bộ chứng minh thiết kế mở rộng được trên mọi cụm.",
    ),
  ],
  { correct: 0, minutes: 28 },
);
