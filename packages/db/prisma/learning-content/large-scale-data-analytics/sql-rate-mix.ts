import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const rateMixCode = `from pyspark.sql import SparkSession

spark = (SparkSession.builder.master("local[2]")
         .appName("Compare observed and common-mix rates")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    counts = spark.createDataFrame([
        ("N", "local", 12, 10, 9), ("N", "regional", 100, 90, 54),
        ("S", "local", 100, 90, 72), ("S", "regional", 18, 10, 5),
        ("W", "local", 9, 0, 0), ("W", "regional", 16, 10, 7),
    ], "hub STRING, service STRING, orders INT, measured INT, on_time INT")
    reference = spark.createDataFrame([("local", 1), ("regional", 1)], "service STRING, weight INT")
    counts.createOrReplaceTempView("counts")
    reference.createOrReplaceTempView("reference_mix")
    report = spark.sql("""
        WITH hubs AS (SELECT DISTINCT hub FROM counts),
             pooled AS (
                 SELECT hub, SUM(orders) AS orders, SUM(measured) AS measured, SUM(on_time) AS on_time
                 FROM counts GROUP BY hub
             ), standard AS (
                 SELECT h.hub,
                        CASE WHEN MIN(CASE WHEN c.measured > 0 THEN 1 ELSE 0 END) = 1
                             THEN SUM(r.weight * (1.0 * c.on_time / NULLIF(c.measured, 0))) / SUM(r.weight)
                        END AS common_mix
                 FROM hubs h CROSS JOIN reference_mix r
                 LEFT JOIN counts c ON h.hub = c.hub AND r.service = c.service
                 GROUP BY h.hub
             )
        SELECT p.*, s.common_mix FROM pooled p JOIN standard s ON p.hub = s.hub ORDER BY p.hub
    """)
    for r in report.collect():
        pooled = f"{100 * r.on_time / r.measured:.1f}%" if r.measured else "NA"
        adjusted = f"{100 * r.common_mix:.1f}%" if r.common_mix is not None else "NA"
        print(f"{r.hub}:coverage={r.measured}/{r.orders},pooled={pooled},common_mix={adjusted}")
finally:
    spark.stop()`;

export const rateMixOutput = `N:coverage=100/112,pooled=63.0%,common_mix=75.0%
S:coverage=100/118,pooled=77.0%,common_mix=65.0%
W:coverage=10/25,pooled=70.0%,common_mix=NA`;

export const readingRateMix = note(
  "compare-observed-rates-at-a-common-service-mix",
  b(
    "Compare hub rates at the same service mix",
    "So tỷ lệ đúng hẹn khi các điểm có cùng cơ cấu dịch vụ",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A pooled on-time rate describes the outcomes observed at a hub with its actual mix of measured shipments. To compare two hubs under the same mix, weight their service-specific observed rates using one common reference. These are different questions. Neither rate measures performance among shipments whose outcome is missing.",
          "Tỷ lệ đúng hẹn gộp mô tả kết quả quan sát được ở một điểm với cơ cấu dịch vụ thực tế của các đơn có số đo. Muốn đặt hai điểm vào cùng cơ cấu, lấy tỷ lệ quan sát theo từng dịch vụ rồi áp cùng một bộ trọng số tham chiếu. Hai tỷ lệ trả lời hai câu hỏi khác nhau. Không tỷ lệ nào cho biết kết quả của các đơn thiếu số đo.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Inputs are prevalidated counts: one row per hub and service, with on_time no greater than measured and measured no greater than orders. The reference contains all services in this example, each with one positive weight. Pool by summing counts before dividing. Build every hub-reference-service combination before joining the service counts, so both missing groups and zero coverage make the standardized rate unavailable. A group with no recorded outcome must not contribute a zero rate. This cross join is bounded by a small reference list, not a join of the original shipment rows.",
            "Dữ liệu đã được kiểm tra: mỗi cặp điểm và dịch vụ một dòng; số đúng hẹn không lớn hơn số có số đo, và số có số đo không lớn hơn tổng đơn. Bảng tham chiếu gồm đủ các dịch vụ trong ví dụ, mỗi dịch vụ một trọng số dương. Khi tính tỷ lệ gộp, cộng số đếm rồi mới chia. Tạo đủ cặp điểm và dịch vụ tham chiếu trước khi nối bảng số đếm, để dịch vụ vắng hẳn hoặc có 0 số đo đều làm tỷ lệ theo cơ cấu chung chưa xác định. Không lấy tỷ lệ 0 cho nhóm chưa có kết quả nào. Phép nối chéo chỉ dùng danh sách tham chiếu nhỏ, không nối chéo các dòng vận đơn gốc.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "N has service rates of 9/10 for local and 54/90 for regional, versus S's 72/90 and 5/10. N is higher within each service, yet S has the higher pooled rate because most measured shipments at S use local service. At a reference mix of one-half local and one-half regional, N is at 75% and S at 65%. W lacks local measurements, so its 70% among measured shipments does not produce a standardized value.",
            "N đúng hẹn 9/10 ở dịch vụ nội vùng và 54/90 ở dịch vụ liên vùng; S lần lượt là 72/90 và 5/10. N cao hơn trong từng dịch vụ, nhưng S có tỷ lệ gộp cao hơn vì phần lớn đơn có số đo ở S là nội vùng. Áp cơ cấu một nửa nội vùng, một nửa liên vùng, N đạt 75% và S đạt 65%. W không có số đo nội vùng, nên tỷ lệ 70% trên số đơn đo được không đủ để tính tỷ lệ theo cơ cấu chung.",
          )[lang],
          pythonFence(rateMixCode),
          outputFence(rateMixOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Standardizing is not proving a cause",
          "Đưa về cùng cơ cấu không chứng minh nguyên nhân",
        ),
        variation: b(
          "Changing the reference mix changes the standardized rates without changing any observations. Choose and document the reference before ranking hubs. Service is only one possible source of differences; routes, staffing, or selective missing scans can matter within each service. Report coverage beside both comparisons and keep the metric descriptive.",
          "Đổi cơ cấu tham chiếu làm đổi tỷ lệ theo cơ cấu chung dù số liệu gốc không đổi. Hãy chọn và ghi rõ cơ cấu trước khi xếp hạng. Dịch vụ chỉ là một nguồn khác biệt; tuyến, nhân lực hoặc việc thiếu lượt quét có chọn lọc vẫn có thể ảnh hưởng trong từng dịch vụ. Công bố mức độ có số đo cạnh cả hai cách so sánh và chỉ diễn giải kết quả theo hướng mô tả.",
        )[lang],
        practice: [
          b(
            "Change the reference weights to 3 for local and 1 for regional. Which outputs change?",
            "Đổi trọng số tham chiếu thành 3 cho nội vùng và 1 cho liên vùng. Kết quả nào thay đổi?",
          ),
          b(
            "N's common-mix rate becomes 82.5%, S's becomes 72.5%, and W remains unavailable. Coverage and pooled rates stay the same.",
            "Tỷ lệ theo cơ cấu chung của N thành 82,5%, của S thành 72,5%, còn W vẫn chưa xác định. Mức độ có số đo và tỷ lệ gộp không đổi.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html): Spark null semantics. Explain why a plain SUM of weighted rates would skip unknown service rates unless the query checks completeness explicitly.",
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html): cách Spark xử lý NULL (tiếng Anh). Giải thích vì sao chỉ dùng SUM sẽ bỏ qua dịch vụ chưa tính được tỷ lệ nếu truy vấn không kiểm tra đủ các nhóm.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A positive-weight service has no measured outcomes. Can a hub's exact common-mix rate be reported under this contract?",
    "Một dịch vụ có trọng số dương nhưng không có kết quả đo được. Theo quy tắc này, có thể công bố tỷ lệ chính xác theo cơ cấu chung của điểm không?",
  ),
  [
    b(
      "No; the service rate required by the reference is unknown.",
      "Không; thiếu tỷ lệ của một dịch vụ mà bảng tham chiếu cần.",
    ),
    b(
      "Yes; put zero on-time for that service and use the full denominator.",
      "Có; coi dịch vụ đó đúng hẹn 0% rồi giữ nguyên mẫu số.",
    ),
    b(
      "Yes; discard the missing service and describe the result as the same reference mix.",
      "Có; bỏ dịch vụ thiếu rồi vẫn gọi kết quả là cùng cơ cấu tham chiếu.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
