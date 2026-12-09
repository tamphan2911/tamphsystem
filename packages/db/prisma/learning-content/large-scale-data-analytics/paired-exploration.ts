import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { readShipments, startSpark } from "./joins";

export const pairedCode = `${startSpark("Paired shipment exploration")}
try:
${readShipments}
    routes = read_csv("routes.csv", "hub STRING, service STRING, route_km INT")
    keys = ["hub", "service"]
    if routes.groupBy(*keys).count().where(F.col("count") > 1).limit(1).count():
        raise ValueError("duplicate route key")
    shipments.join(
        routes.withColumn("route_found", F.lit(True)), keys, "left"
    ).createOrReplaceTempView("shipment_routes")

    summary = spark.sql("""
        WITH pairs AS (
            SELECT service, route_found, route_km, elapsed_hours,
                   route_km IS NOT NULL AND elapsed_hours IS NOT NULL AS complete
            FROM shipment_routes
        )
        SELECT service,
               COUNT(*) AS orders,
               SUM(CASE WHEN route_found IS NULL THEN 1 ELSE 0 END) AS unmatched,
               SUM(CASE WHEN elapsed_hours IS NULL THEN 1 ELSE 0 END) AS missing_duration,
               COUNT(CASE WHEN complete THEN 1 END) AS paired,
               COUNT(DISTINCT CASE WHEN complete THEN route_km END) AS varying_km,
               COUNT(DISTINCT CASE WHEN complete THEN elapsed_hours END) AS varying_hours,
               CORR(route_km, elapsed_hours) AS correlation
        FROM pairs
        GROUP BY service
        ORDER BY service
    """)
    for row in summary.collect():
        usable = row.paired >= 2 and row.varying_km >= 2 and row.varying_hours >= 2
        r = f"{row.correlation:.3f}" if usable else "NA"
        print(f"{row.service}:{row.orders},{row.unmatched},{row.missing_duration},{row.paired},{r}")
finally:
    spark.stop()`;
export const pairedOutput = "express:4,0,1,3,0.693\nstandard:4,2,1,2,NA";

export const readingPairs = note(
  "explore-the-paired-sample",
  b(
    "Report the sample behind a correlation",
    "Báo cáo rõ những đơn dùng để tính tương quan",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Operations asks whether longer routes tend to take longer. Pearson correlation measures linear association in rows with both values. It cannot describe orders excluded by missing fields or show that distance caused delays. Separate express and standard because combining services could mostly measure differences between services rather than differences within a service.",
          "Nhóm vận hành hỏi tuyến xa hơn có thường mất nhiều thời gian hơn không. Hệ số Pearson đo mức liên hệ tuyến tính trên những đơn có đủ hai số đo. Hệ số này không mô tả các đơn bị loại vì thiếu dữ liệu, cũng không chứng minh quãng đường gây chậm. Hãy tách express và standard vì gộp hai dịch vụ có thể chủ yếu phản ánh khác biệt giữa dịch vụ thay vì trong từng dịch vụ.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Use [shipments.csv](${courseFiles}/shipments.csv) and [routes.csv](${courseFiles}/routes.csv) in the same working folder. Keep all shipments for coverage. In the query, flag rows with both values and count them. Before interpreting CORR, verify both fields vary in those same rows. Missing duration and missing route are diagnostic counts that can overlap.`,
            `Đặt [shipments.csv](${courseFiles}/shipments.csv) và [routes.csv](${courseFiles}/routes.csv) trong cùng thư mục. Giữ mọi đơn khi kiểm tra mức độ đủ dữ liệu. Trong truy vấn, đánh dấu rồi đếm các dòng có đủ hai số đo. Trước khi đọc CORR, kiểm tra cả hai trường có thay đổi trên chính các dòng đó. Hai nhóm thiếu thời gian và thiếu tuyến có thể trùng nhau.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "The columns are total orders, unmatched routes, missing durations, complete pairs and Pearson r. Express has three complete pairs. Its positive r is a description of three observations, not a stable estimate. Standard has two complete pairs but both distances are 195 km. The correlation is undefined: there is no distance variation to relate to hours.",
            "Các cột lần lượt là tổng số đơn, số không tìm thấy tuyến, số thiếu thời gian, số có đủ hai số đo và hệ số Pearson r. Express có ba đơn đủ dữ liệu. Hệ số dương chỉ mô tả ba quan sát, chưa phải ước lượng ổn định. Standard có hai đơn đủ dữ liệu nhưng cả hai đều có quãng đường 195 km. Không tính được hệ số vì quãng đường không thay đổi để so với số giờ.",
          )[lang],
          pythonFence(pairedCode),
          outputFence(pairedOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A nearly perfect coefficient can still be weak evidence",
          "Hệ số gần hoàn hảo vẫn có thể là bằng chứng yếu",
        ),
        variation: b(
          "With only two complete pairs and variation in both fields, Pearson r is +1 or -1. That follows from drawing a straight line through two points. Report paired count and coverage; in a real report also visualize the points and check exposure by date, route and hub before comparing services.",
          "Với chỉ hai đơn có đủ số đo và cả hai biến đều thay đổi, hệ số Pearson bằng +1 hoặc -1. Đó là vì luôn kẻ được đường thẳng qua hai điểm. Hãy báo số đơn đủ dữ liệu và mức độ bao phủ; trong báo cáo thật, vẽ các điểm và kiểm tra dữ liệu theo ngày, tuyến và điểm trung chuyển trước khi so dịch vụ.",
        )[lang],
        practice: [
          b(
            "In a copy of routes.csv, add SOUTH,standard,140. Before rerunning, predict how the route and paired counts change. Does the remaining missing duration disappear?",
            "Trong bản sao routes.csv, thêm SOUTH,standard,140. Trước khi chạy lại, dự đoán số thiếu tuyến và số đơn đủ hai số đo đổi thế nào. Thời gian còn thiếu có mất đi không?",
          ),
          b(
            "Standard now matches all four orders. Three have both fields, since one duration remains missing. Distances now vary among those three so Spark can calculate r, but the sample is still too small for a strong conclusion.",
            "Cả bốn đơn standard nay tìm thấy tuyến. Ba đơn có đủ hai trường vì một đơn vẫn thiếu thời gian. Quãng đường thay đổi trong ba đơn này nên Spark tính được r, nhưng mẫu còn quá nhỏ để kết luận chắc chắn.",
          ),
        ],
        further: b(
          "Source: [PySpark Pearson correlation](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.corr.html). Focus on what the reported coefficient does and does not describe.",
          "Source (tiếng Anh): [Hệ số tương quan Pearson trong PySpark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.corr.html). Chú ý hệ số mô tả được điều gì và không mô tả được điều gì.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What should a report show when every complete pair has the same distance?",
    "Báo cáo nên ghi gì nếu mọi đơn có đủ số đo đều có cùng quãng đường?",
  ),
  [
    b(
      "Correlation is undefined; show the paired count and the lack of distance variation.",
      "Hệ số không xác định; ghi rõ số đơn đủ dữ liệu và quãng đường không thay đổi.",
    ),
    b(
      "Correlation is zero; distance can never matter for this service.",
      "Tương quan bằng 0; quãng đường không bao giờ ảnh hưởng dịch vụ này.",
    ),
    b(
      "Correlation is one because the distances agree.",
      "Tương quan bằng 1 vì các quãng đường bằng nhau.",
    ),
  ],
  { correct: 0, minutes: 33 },
);
