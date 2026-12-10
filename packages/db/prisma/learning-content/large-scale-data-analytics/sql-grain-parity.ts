import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const grainParityCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Compare reporting grains")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    shipments = spark.createDataFrame([
        ("001", "N", "express", 2, 2), ("002", "N", "standard", 3, 4),
        ("003", "N", None, 2, None), ("004", "N", "express", 2, 0),
        ("005", "S", "express", 2, None), ("006", "S", "standard", 3, 1),
    ], "id STRING, hub STRING, service STRING, promised INT, elapsed INT")
    shipments.createOrReplaceTempView("shipments")
    expected = spark.sql("""
        SELECT GROUPING(service) AS level, hub, service, COUNT(*) AS orders,
               COUNT(elapsed) AS measured,
               SUM(CASE WHEN elapsed <= promised THEN 1 ELSE 0 END) AS on_time
        FROM shipments GROUP BY GROUPING SETS ((hub, service), (hub))
    """)

    def api_rows(frame):
        def aggregate(groups):
            return groups.agg(F.count("*").alias("orders"), F.count("elapsed").alias("measured"),
                              F.count(F.when(F.col("elapsed") <= F.col("promised"), 1)).alias("on_time"))
        detail = aggregate(frame.groupBy("hub", "service")).withColumn("level", F.lit(0))
        hub = aggregate(frame.groupBy("hub")).withColumn("level", F.lit(1))
        return detail.unionByName(hub, allowMissingColumns=True)

    def compare(name, candidate):
        canonical = candidate.select(*expected.columns)
        for level in [0, 1]:
            reference = expected.where(F.col("level") == level)
            observed = canonical.where(F.col("level") == level)
            missing = reference.exceptAll(observed).count()
            extra = observed.exceptAll(reference).count()
            print(f"{name},level={level}:missing={missing},extra={extra}")

    compare("correct", api_rows(shipments))
    swapped = shipments.withColumn("service", F.when(F.col("id") == "001", "standard")
                                   .when(F.col("id") == "002", "express").otherwise(F.col("service")))
    compare("swapped", api_rows(swapped))
    for r in expected.where("hub = 'N'").orderBy("level", "service").collect():
        service = "all" if r.level == 1 else (r.service or "missing")
        print(f"N,{service}:{r.orders},{r.measured},{r.on_time}")
finally:
    spark.stop()`;

export const grainParityOutput = `correct,level=0:missing=0,extra=0
correct,level=1:missing=0,extra=0
swapped,level=0:missing=2,extra=2
swapped,level=1:missing=0,extra=0
N,missing:1,0,0
N,express:2,2,2
N,standard:1,1,0
N,all:4,3,2`;

export const readingGrainParity = note(
  "test-sql-parity-at-detail-and-subtotal-grains",
  b(
    "Catch SQL report errors hidden by matching hub totals",
    "Tìm lỗi khi tổng theo điểm vẫn khớp",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Operations publishes one report by hub and service and a second view by hub only. A mapping error can move shipments between services without changing any hub total. Comparing overall totals, or even every hub total, cannot establish that the service report is correct. Define both grains in the test and keep a report-level column alongside hub and service.",
          "Bộ phận vận hành công bố báo cáo theo điểm và dịch vụ, đồng thời có bảng tổng chỉ theo điểm. Lỗi gán nhãn có thể chuyển đơn từ dịch vụ này sang dịch vụ khác mà không đổi bất kỳ tổng theo điểm nào. So tổng chung, kể cả so đủ mọi tổng theo điểm, vẫn chưa chứng minh báo cáo theo dịch vụ đúng. Cần kiểm tra cả hai cấp và giữ cột chỉ cấp báo cáo bên cạnh điểm và dịch vụ.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run on the six embedded shipments. Promised and elapsed durations are in hours; a measured elapsed time no greater than the promise counts as on time. SQL uses GROUPING SETS for both grains. The DataFrame path independently groups twice, then unions by name. Check row copies in both directions within each level. The sample injects a service swap after validating the normal path. The expected rows are a reference for this fixture, not proof of correct upstream service labels in production.",
            "Chạy với sáu vận đơn có sẵn. Thời gian cam kết và thực tế tính bằng giờ; đơn có số đo và không vượt cam kết được tính là đúng hẹn. SQL dùng GROUPING SETS cho hai cấp. Cách DataFrame thực hiện hai phép nhóm riêng rồi ghép theo tên cột. Ở mỗi cấp, kiểm tra các dòng thiếu và thừa. Sau khi kiểm tra cách đúng, ví dụ cố ý đổi nhãn dịch vụ giữa hai đơn. Kết quả chuẩn chỉ đối chiếu được dữ liệu mẫu, không xác nhận nhãn dịch vụ của hệ thống nguồn trong thực tế.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "At N, shipment 001 was on time in express and 002 was late in standard. Swapping their services preserves the number of orders and measurements for each service, but moves one on-time count from express to standard. The comparison reports two missing expected rows and two extra candidate rows at detail level. The missing-service group is a detail row, distinct from the subtotal, even though both store null in the service column.",
            "Ở N, đơn 001 giao đúng hẹn thuộc express, còn đơn 002 giao trễ thuộc standard. Đổi dịch vụ của hai đơn không làm đổi số đơn hoặc số có số đo ở từng dịch vụ, nhưng chuyển một lượt đúng hẹn từ express sang standard. Bảng đối chiếu phát hiện thiếu hai dòng chuẩn và thừa hai dòng kết quả ở cấp chi tiết. Nhóm thiếu tên dịch vụ là dòng chi tiết, không phải dòng tổng, dù cả hai đều để null ở cột dịch vụ.",
          )[lang],
          pythonFence(grainParityCode),
          outputFence(grainParityOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A passing aggregate test does not check every key",
          "Tổng khớp không có nghĩa là mọi khóa đều đúng",
        ),
        variation: b(
          "The parity test checks only the specified outputs, which is appropriate for a report contract. If two shipments within one service have equal metrics, swapping their IDs can still evade this comparison. Check identifiers and upstream grains separately when the report must support drill-down. Keep exact counts for comparison and round presentation rates only afterward.",
          "Bước đối chiếu chỉ kiểm tra các chỉ tiêu đã quy định ở đầu ra, phù hợp với yêu cầu của báo cáo. Nếu hai đơn cùng dịch vụ có chỉ tiêu giống nhau, đổi nhầm mã đơn vẫn có thể qua kiểm tra này. Khi báo cáo cần xem chi tiết đến từng đơn, phải kiểm tra riêng mã và cấp dữ liệu nguồn. So sánh bằng số đếm chính xác rồi mới làm tròn tỷ lệ để hiển thị.",
        )[lang],
        practice: [
          b(
            "Set shipment 002's elapsed duration to 3 and rerun with the service swap still enabled. Why do both levels now pass?",
            "Đổi thời gian thực tế của đơn 002 thành 3 rồi chạy lại, vẫn giữ thao tác đổi dịch vụ. Vì sao cả hai cấp đều đạt?",
          ),
          b(
            "Both swapped rows are now measured and on time. The aggregate contract cannot see the service swap because the counts are unchanged. An ID-level mapping check would still detect it.",
            "Hai đơn bị đổi dịch vụ nay đều có số đo và đều đúng hẹn. Bộ chỉ tiêu tổng hợp không phát hiện đổi nhãn vì số đếm không đổi. Kiểm tra dịch vụ theo mã đơn vẫn phát hiện được.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-groupby.html): Spark grouping sets. Sketch the two equivalent GROUP BY queries and explain why their outputs need a level label before being combined.",
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-groupby.html): GROUPING SETS trong Spark (tiếng Anh). Viết phác hai truy vấn GROUP BY tương ứng và giải thích vì sao cần gắn nhãn cấp trước khi ghép kết quả.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Hub totals match while two service rows differ. Which evidence is needed before accepting the service report?",
    "Tổng theo điểm khớp nhưng hai dòng theo dịch vụ khác nhau. Cần bằng chứng nào trước khi chấp nhận báo cáo theo dịch vụ?",
  ),
  [
    b(
      "Check exact detail rows at (hub, service) against their stated contract.",
      "Đối chiếu chính xác từng dòng chi tiết theo cặp (điểm, dịch vụ) với yêu cầu của báo cáo.",
    ),
    b(
      "Compare the hub totals again in the opposite sort order.",
      "So lại tổng theo điểm nhưng đổi thứ tự sắp xếp.",
    ),
    b(
      "Accept it if the fleet total still matches.",
      "Chấp nhận nếu tổng toàn hệ thống vẫn khớp.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
