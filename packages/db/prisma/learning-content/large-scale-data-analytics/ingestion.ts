import { note, bilingual } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { localSparkSetup } from "./architecture";

export const ingestionCode = `from pathlib import Path
from pyspark.sql import SparkSession, functions as F

spark = (
    SparkSession.builder.master("local[2]")
    .appName("Shipment scan ingestion")
    .config("spark.sql.shuffle.partitions", 4)
    .config("spark.ui.enabled", "false")
    .getOrCreate()
)
spark.sparkContext.setLogLevel("ERROR")
try:
    rows = (
        spark.read.option("mode", "FAILFAST")
        .schema("shipment_id STRING, hub STRING, scan STRUCT<status: STRING, hours: INT>")
        .json(Path("shipment-scans.jsonl").resolve().as_uri())
    )
    flat = rows.select("shipment_id", "hub", "scan.status", "scan.hours")
    classified = flat.withColumn(
        "reason",
        F.when(F.col("shipment_id").isNull(), "missing_id")
        .when(F.col("hub").isNull(), "missing_hub")
        .when(
            F.col("status").isNull() | ~F.col("status").isin("delivered", "in_transit"),
            "unknown_status",
        )
        .when(F.col("hours") < 0, "negative_hours")
        .when((F.col("status") == "delivered") & F.col("hours").isNull(), "missing_delivered_hours")
        .otherwise("accepted"),
    )
    for row in classified.groupBy("reason").count().orderBy("reason").collect():
        print(f"{row.reason}:{row['count']}")
finally:
    spark.stop()`;
export const ingestionOutput =
  "accepted:8\nmissing_delivered_hours:1\nnegative_hours:1";

export const readingIngestion = note(
  "classify-nested-scan-records",
  b(
    "Give rejected scan records a reason",
    "Gắn lý do cho bản ghi quét bị loại",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The CSV report treats an unmeasured shipment separately from a late shipment. In the event source, a missing timing field can also be valid when a delivery is still in transit. The same omission is a data-quality problem when a record says the parcel was delivered. Keep the accepted and rejected counts explicit; neither deleting every null nor filling them with zero preserves the source meaning.",
          "Báo cáo CSV tách vận đơn thiếu số đo khỏi vận đơn trễ. Trong nguồn sự kiện, ô thời gian bị bỏ trống có thể hợp lệ nếu hàng vẫn đang vận chuyển. Nhưng nếu bản ghi nói đã giao, thiếu thời gian lại là vấn đề chất lượng dữ liệu. Cần ghi rõ số nhận và số loại; xóa mọi giá trị thiếu hoặc điền 0 đều làm sai ý nghĩa dữ liệu.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `[Download shipment-scans.jsonl](${courseFiles}/shipment-scans.jsonl). Each line contains one JSON object for one shipment in this instructional snapshot. The nested scan has a status and a duration in hours. Read with a known schema, then select the two nested fields. FAILFAST rejects malformed source data when evaluated; the reason column classifies semantically invalid records that the parser can still read. Use the first applicable reason to avoid double counting.`,
            `[Tải shipment-scans.jsonl](${courseFiles}/shipment-scans.jsonl). Mỗi dòng là một đối tượng JSON cho một vận đơn trong bộ dữ liệu bài học. Trường scan chứa trạng thái và thời gian tính bằng giờ. Đọc theo lược đồ đã biết rồi lấy hai trường con. FAILFAST báo lỗi khi Spark thực thi đọc dữ liệu sai định dạng; cột reason phân loại những dòng đọc được nhưng sai quy tắc nghiệp vụ. Dùng lý do đầu tiên phù hợp để không đếm trùng.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Rows 004 and 008 are in transit, so a blank time is accepted. Row 009 is rejected for negative hours, and 010 is rejected because a delivered record has no hours. The counts reconcile to ten. Being accepted does not mean on time: that decision also requires the promise field from a different source.",
            "Hai đơn 004 và 008 vẫn đang đi nên chấp nhận thiếu thời gian. Đơn 009 bị loại vì số giờ âm; đơn 010 bị loại vì trạng thái đã giao nhưng thiếu số giờ. Tổng các nhóm khớp mười dòng. Được nhận không có nghĩa là giao đúng hẹn: muốn kết luận còn cần thời gian cam kết từ nguồn khác.",
          )[lang],
          pythonFence(ingestionCode),
          outputFence(ingestionOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A record can violate more than one rule",
          "Một bản ghi có thể sai nhiều quy tắc",
        ),
        variation: b(
          "If a record has an unknown status and negative hours, this report assigns unknown_status. Reversing rule order changes the reason counts but should not change which records are accepted. A null status needs its own isNull check: negating a comparison against null does not turn it into true. In Spark, a filter keeps only true, so a missing status can slip past a rejection filter that checks only for values outside the list.",
          "Nếu trạng thái không hợp lệ và số giờ âm, báo cáo này gán unknown_status. Đảo thứ tự quy tắc có thể làm đổi số đếm theo lý do, nhưng không làm đổi danh sách bản ghi được nhận. Trạng thái null cần kiểm tra riêng bằng isNull: phủ định một phép so có kết quả null không biến kết quả thành true. Bộ lọc Spark chỉ giữ dòng cho kết quả true, nên có thể bỏ sót trạng thái thiếu nếu chỉ lọc những giá trị nằm ngoài danh sách.",
        )[lang],
        practice: [
          b(
            "In a copy of the file, change row 004 to delivered and leave hours missing. Rerun the classification. Which counts move? Does the parser necessarily reject this row?",
            "Trong bản sao tệp, đổi đơn 004 thành delivered nhưng vẫn không điền số giờ. Chạy lại. Số đếm nào đổi? Bộ đọc có nhất thiết báo lỗi với dòng này không?",
          ),
          b(
            "Accepted falls to seven and missing_delivered_hours rises to two. The syntax and data types are still valid, so the parser can return the row. It is the business rule that changes its classification.",
            "Số nhận còn bảy và missing_delivered_hours lên hai. Cú pháp và kiểu dữ liệu vẫn đúng nên bộ đọc có thể trả về dòng này. Quy tắc nghiệp vụ mới làm đổi phân loại.",
          ),
        ],
        further: b(
          "Source: [Spark JSON data source](https://spark.apache.org/docs/3.5.10/sql-data-sources-json.html). Identify when the JSON Lines default is appropriate.",
          "Source (tiếng Anh): [Nguồn JSON của Spark](https://spark.apache.org/docs/3.5.10/sql-data-sources-json.html). Xác định khi nào có thể dùng chế độ mỗi dòng là một đối tượng JSON.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which row can be accepted without a measured duration?",
    "Dòng nào có thể được nhận khi thiếu số giờ thực tế?",
  ),
  [
    b(
      "A delivered record with a missing duration",
      "Đơn đã giao nhưng thiếu số giờ",
    ),
    b(
      "An in-transit record with a blank duration",
      "Đơn đang vận chuyển và chưa có số giờ",
    ),
    b("A record with negative elapsed hours", "Đơn có số giờ thực tế âm"),
  ],
  { correct: 1, minutes: 28 },
);
