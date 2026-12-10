import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark } from "./joins";

export const stratifiedPairsCode = `${startSpark("Compare pooled and stratified shipment pairs")}

try:
    shipments = read_csv("service-pair-audit.csv", "id STRING, service STRING, km INT, minutes INT")
    shipments.createOrReplaceTempView("shipments")
    report = spark.sql("""
        WITH pairs AS (
            SELECT service, CASE WHEN km IS NOT NULL AND minutes IS NOT NULL THEN km END AS x,
                   CASE WHEN km IS NOT NULL AND minutes IS NOT NULL THEN minutes END AS y
            FROM shipments
        ), calculated AS (
            SELECT GROUPING(service) AS pooled, service, COUNT(*) AS total, COUNT(x) AS paired,
                   MIN(x) AS x_min, MAX(x) AS x_max, MIN(y) AS y_min, MAX(y) AS y_max,
                   CORR(x, y) AS r
            FROM pairs GROUP BY GROUPING SETS ((service), ())
        )
        SELECT pooled, service, total, paired,
               CASE WHEN paired >= 3 AND x_min < x_max AND y_min < y_max THEN r END AS r
        FROM calculated ORDER BY pooled, service
    """)
    for row in report.collect():
        label = "all" if row.pooled else row.service
        r = f"{row.r:+.3f}" if row.r is not None else "NA"
        print(f"{label}:pairs={row.paired}/{row.total},r={r}")
finally:
    spark.stop()`;

export const stratifiedPairsOutput = `express:pairs=3/4,r=+1.000
special:pairs=0/1,r=NA
standard:pairs=3/4,r=+1.000
all:pairs=6/9,r=-0.816`;

export const readingStratifiedPairs = note(
  "compare-pooled-and-service-specific-correlations",
  b(
    "Check whether a pooled correlation survives grouping by service",
    "Kiểm tra tương quan gộp có còn đúng trong từng dịch vụ không",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "An analyst sees that longer routes appear to finish faster. Is the pattern also present among shipments receiving the same service? In this synthetic example express handles longer trips but uses a faster process, whereas standard serves shorter trips. A pooled coefficient can combine a difference between services with associations within each service.",
          "Phân tích ban đầu cho thấy tuyến xa hơn hình như lại giao nhanh hơn. Xu hướng đó có còn khi chỉ so các đơn cùng dịch vụ không? Trong ví dụ giả lập, express đi xa hơn nhưng dùng quy trình nhanh hơn, còn standard phục vụ tuyến ngắn hơn. Hệ số tính chung có thể trộn khác biệt giữa dịch vụ với mối liên hệ bên trong từng dịch vụ.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Place [service-pair-audit.csv](${courseFiles}/service-pair-audit.csv) in the working folder. Each row is one shipment with audited ID and service; distance is in kilometers and elapsed time is in minutes. Set both analysis fields to null if either is missing, but keep the shipment in the coverage denominator. Compare CORR with the same definition in each service and in all services pooled. This reporting policy requires at least three measured pairs and variation in both fields to show a coefficient. Three pairs are still too few to claim a stable relationship.`,
            `Đặt [service-pair-audit.csv](${courseFiles}/service-pair-audit.csv) trong thư mục làm việc. Mỗi dòng là một vận đơn đã kiểm tra mã và dịch vụ; quãng đường tính bằng kilômét, thời gian tính bằng phút. Nếu thiếu một trong hai số đo, để cả hai cột dùng phân tích là null nhưng vẫn tính đơn vào mẫu số theo dõi. Tính CORR theo cùng quy tắc cho từng dịch vụ và toàn bộ. Bài quy định phải có ít nhất ba cặp và cả hai đại lượng đều thay đổi mới hiện hệ số. Ba cặp vẫn còn quá ít để kết luận mối liên hệ ổn định.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Within express, 100, 120 and 140 km pair with 50, 60 and 70 minutes. Within standard, 20, 40 and 60 km pair with 120, 130 and 140 minutes. In both groups time rises with distance. Yet the group with the longer distances has lower times overall, so the coefficient reverses sign when the six complete pairs are pooled. Special shows its one shipment but has no coefficient.",
            "Trong express, các quãng 100, 120 và 140 km đi cùng 50, 60 và 70 phút. Trong standard, các quãng 20, 40 và 60 km đi cùng 120, 130 và 140 phút. Ở cả hai nhóm, quãng đường tăng thì thời gian cũng tăng. Tuy nhiên, nhóm có tuyến xa hơn lại có thời gian thấp hơn nói chung, nên khi gộp sáu cặp đủ số đo, hệ số đổi dấu. Nhóm special vẫn hiện một đơn nhưng chưa có hệ số.",
          )[lang],
          pythonFence(stratifiedPairsCode),
          outputFence(stratifiedPairsOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Compare like with like, but do not infer a cause",
          "So các đơn tương đồng nhưng chưa kết luận nguyên nhân",
        ),
        variation: b(
          "A service label does not control for every difference between shipments. The measured distance ranges do not overlap here, so direct claims about switching a particular shipment to another service would extrapolate. Check a scatter plot colored by service, review paired coverage and shared distance ranges, and look for comparable routes before designing a performance test.",
          "Biết tên dịch vụ không có nghĩa đã loại hết khác biệt giữa các đơn. Trong các cặp đo được ở đây, hai dải quãng đường không giao nhau, nên kết luận về việc chuyển một đơn cụ thể sang dịch vụ khác là suy rộng ngoài dữ liệu. Hãy xem biểu đồ phân tán tô màu theo dịch vụ, kiểm tra mức độ có đủ số đo, tìm phần quãng đường chung và các tuyến tương đồng trước khi thiết kế phép thử.",
        )[lang],
        practice: [
          b(
            "Blank out the measured 50 minutes on shipment 001. Rerun. Which denominator stays four and why does express now show NA?",
            "Xóa thời gian 50 phút của đơn 001 rồi chạy lại. Mẫu số nào vẫn là bốn và vì sao express hiện NA?",
          ),
          b(
            "Express still has four manifest rows but now only two complete pairs. The no-coefficient rule is a reporting policy, not evidence of zero correlation.",
            "Express vẫn có bốn dòng vận đơn nhưng chỉ còn hai cặp đủ số đo. Không hiện hệ số là quy định của báo cáo, không phải bằng chứng tương quan bằng 0.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.corr.html): Spark CORR computes Pearson correlation. Compare this calculation with a service-colored scatter plot before writing a conclusion.",
          "[Source](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.corr.html): CORR của Spark tính tương quan Pearson (tiếng Anh). Đối chiếu với biểu đồ phân tán tô màu theo dịch vụ trước khi viết kết luận.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Pooled correlation is negative while each of two adequately measured services is positive. What should the report say?",
    "Hệ số gộp âm nhưng hai dịch vụ có đủ số đo đều cho hệ số dương. Báo cáo nên ghi gì?",
  ),
  [
    b(
      "The association differs at the two levels; report both, check group mix and avoid causal claims.",
      "Mối liên hệ khác nhau ở hai cấp; báo cả hai, kiểm tra cơ cấu nhóm và không kết luận nhân quả.",
    ),
    b(
      "Discard the grouped results because the pooled sample is larger.",
      "Bỏ kết quả từng nhóm vì mẫu gộp lớn hơn.",
    ),
    b(
      "The negative pooled coefficient proves longer trips are inherently faster.",
      "Hệ số gộp âm chứng minh chuyến xa vốn giao nhanh hơn.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
