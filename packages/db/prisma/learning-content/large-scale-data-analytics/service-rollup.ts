import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const rollupCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Distinguish missing category and subtotal")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    loads = spark.createDataFrame([
        ("N", "express", 0), ("N", "express", 4), ("N", None, 5),
        ("N", "standard", None), ("S", None, 2), ("S", "express", 3),
    ], "hub STRING, service STRING, packages INT")
    stats = loads.rollup("hub", "service").agg(
        F.grouping_id("hub", "service").alias("level"),
        F.grouping("service").alias("service_rolled_up"),
        F.count("*").alias("load_count"),
        F.count("packages").alias("measured"),
        F.sum("packages").alias("known_packages"),
    )
    for row in stats.orderBy("level", "hub", "service").collect():
        hub = "[all hubs]" if row.level == 3 else row.hub
        service = "[all services]" if row.service_rolled_up else (row.service or "[missing]")
        pkg = row.known_packages if row.known_packages is not None else "NA"
        print(f"{row.level},{hub},{service}:{row.load_count},{row.measured},{pkg}")
    by_level = stats.groupBy("level").agg(F.sum("load_count").alias("loads"))
    levels = [f"{row.level}={row.loads}" for row in by_level.orderBy("level").collect()]
    print("reconcile:" + ",".join(levels))
finally:
    spark.stop()`;

export const rollupOutput = `0,N,[missing]:1,1,5
0,N,express:2,2,4
0,N,standard:1,0,NA
0,S,[missing]:1,1,2
0,S,express:1,1,3
1,N,[all services]:4,3,9
1,S,[all services]:2,2,5
3,[all hubs],[all services]:6,5,14
reconcile:0=6,1=6,3=6`;

export const readingServiceRollup = note(
  "label-rollup-rows-without-hiding-missing-categories",
  b(
    "Keep missing categories separate from subtotal rows",
    "Tách nhóm chưa rõ khỏi các dòng tổng hợp",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A shipment report needs detail by hub and service, subtotals by hub, and a grand total. Service can genuinely be missing. Spark also represents an omitted grouping column with null in subtotal rows. Two rows can therefore both display hub N and service null while representing different populations.",
          "Báo cáo cần chi tiết theo điểm và dịch vụ, tổng theo điểm và tổng chung. Một dòng dữ liệu thật có thể thiếu tên dịch vụ. Spark cũng để null ở cột bị lược khỏi phép nhóm khi tính tổng. Vì vậy, hai dòng có thể cùng hiện điểm N và dịch vụ null nhưng nói về hai tập vận đơn khác nhau.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run with the embedded six loads. rollup(hub, service) produces groupings (hub, service), (hub), and (). grouping(service) is 1 only when the report level omits service. Use grouping_id as part of the output key so a detail group with missing service does not collide with its hub subtotal. Count all loads and measured counts separately; a group with no recorded package counts has an unknown sum. Assume nonempty labels where service is supplied and a known hub on each input row.",
            "Chạy với sáu chuyến có sẵn. rollup(hub, service) tạo ba mức nhóm: (điểm, dịch vụ), (điểm) và tổng chung. grouping(service) chỉ bằng 1 khi cấp báo cáo bỏ cột dịch vụ. Đưa grouping_id vào khóa đầu ra để nhóm chi tiết thiếu tên dịch vụ không trùng với dòng tổng theo điểm. Đếm riêng tổng số chuyến và số chuyến có số đo; nếu cả nhóm thiếu số kiện thì chưa biết tổng. Ví dụ giả định mỗi dòng có điểm rõ ràng, và tên dịch vụ nếu có thì không rỗng.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Read values as all loads, measured loads, and sum of known packages. At N, the detail row for missing service has one load with five packages. The hub subtotal has four loads and nine known packages. The known zero in express is measured, while standard has one load and no measurement. Each report level counts six loads, so summing all levels would incorrectly produce eighteen.",
            "Đọc ba số lần lượt là tổng số chuyến, số chuyến có số đo và tổng số kiện đã biết. Ở N, dòng chi tiết thiếu tên dịch vụ có một chuyến với năm kiện. Dòng tổng theo điểm có bốn chuyến và chín kiện đã ghi nhận. Số 0 ở express là số đo thật, còn standard có một chuyến nhưng thiếu số đo. Mỗi cấp báo cáo đều đếm sáu chuyến, nên cộng cả ba cấp sẽ nhầm thành mười tám.",
          )[lang],
          pythonFence(rollupCode),
          outputFence(rollupOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Treat report level as a dimension",
          "Coi cấp báo cáo là một chiều phân loại",
        ),
        variation: b(
          "Filter a chart to one level before combining counts. Mark totals with separate metadata rather than replacing all nulls with the same display label. If you also need per-service totals across hubs, add that grouping explicitly; this rollup does not produce the level where only hub is omitted. A distinct customer count can be non-additive even across the detail groups, so check the metric as well as the levels.",
          "Chọn một cấp trước khi cộng số liệu để vẽ biểu đồ. Đánh dấu dòng tổng bằng thông tin riêng, không thay mọi giá trị null bằng cùng một nhãn hiển thị. Nếu cần tổng của từng dịch vụ trên tất cả điểm, phải thêm cấp nhóm đó; phép rollup này không có cấp chỉ bỏ cột điểm. Ngay trong các nhóm chi tiết, số khách hàng khác nhau có thể không cộng được; cần kiểm tra cả chỉ tiêu chứ không chỉ kiểm tra cấp.",
        )[lang],
        practice: [
          b(
            "Change the unknown N standard package count to zero and rerun. What changes besides the detail row?",
            "Đổi số kiện chưa rõ của N standard thành 0 rồi chạy lại. Ngoài dòng chi tiết, dòng nào đổi?",
          ),
          b(
            "The N subtotal now has four measured loads and the grand total has six. Known package totals stay at 9 for N and 14 overall. All load counts stay the same.",
            "Tổng theo N nay có bốn chuyến có số đo, tổng chung có sáu. Tổng kiện đã biết vẫn là 9 ở N và 14 toàn bộ. Số chuyến không đổi.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.grouping_id.html): Spark grouping_id. Use its bit formula to explain why the levels are 0, 1 and 3, not 0, 1 and 2.",
          "[Source](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.grouping_id.html): grouping_id của Spark (tiếng Anh). Dựa vào cách tính theo từng bit, giải thích vì sao mã các cấp là 0, 1 và 3, không phải 0, 1 và 2.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "With hub N and a null service, how do you know this row is the N subtotal?",
    "Một dòng có điểm N và dịch vụ null. Làm sao biết đó là dòng tổng của N?",
  ),
  [
    b(
      "Check that grouping(service) equals 1.",
      "Kiểm tra grouping(service) bằng 1.",
    ),
    b(
      "A null service is always a subtotal.",
      "Cứ dịch vụ null thì đó là dòng tổng.",
    ),
    b(
      "Check whether the known package sum is greater than zero.",
      "Kiểm tra tổng số kiện đã biết có lớn hơn 0 không.",
    ),
  ],
  { correct: 0, minutes: 33 },
);
