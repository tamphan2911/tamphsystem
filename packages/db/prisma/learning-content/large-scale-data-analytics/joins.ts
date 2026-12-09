import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const startSpark = (name: string) => `from pathlib import Path
from pyspark.sql import SparkSession, functions as F

spark = (
    SparkSession.builder.master("local[2]")
    .appName("${name}")
    .config("spark.sql.shuffle.partitions", 4)
    .config("spark.ui.enabled", "false")
    .getOrCreate()
)
spark.sparkContext.setLogLevel("ERROR")

def read_csv(name, schema):
    return (
        spark.read.option("header", True)
        .option("mode", "FAILFAST")
        .schema(schema)
        .csv(Path(name).resolve().as_uri())
    )`;

export const readShipments = `    shipments = read_csv(
        "shipments.csv",
        "shipment_id STRING, hub STRING, service STRING, promised_hours INT, elapsed_hours INT",
    )`;

export const joinCode = `${startSpark("Shipment route join")}
try:
${readShipments}
    invalid_id = shipments.groupBy("shipment_id").count().where(
        F.col("shipment_id").isNull() | (F.col("count") > 1)
    )
    if invalid_id.limit(1).count():
        raise ValueError("shipments must have one row per non-null shipment ID")

    routes = read_csv("routes.csv", "hub STRING, service STRING, route_km INT")
    keys = ["hub", "service"]
    duplicate = routes.groupBy(*keys).count().where(F.col("count") > 1)
    if duplicate.limit(1).count() or routes.where(
        F.col("hub").isNull() | F.col("service").isNull()
    ).limit(1).count():
        raise ValueError("routes must have one row per non-null hub and service")

    joined = shipments.join(routes.withColumn("route_found", F.lit(True)), keys, "left")
    if joined.count() != shipments.count():
        raise ValueError("shipment count changed")

    summary = joined.groupBy("hub").agg(
        F.count("*").alias("orders"),
        F.count("route_found").alias("matched"),
        F.count("route_km").alias("distances"),
    )
    for row in summary.orderBy("hub").collect():
        print(f"{row.hub}:{row.orders},{row.matched},{row.distances}")

    for row in shipments.join(routes, keys, "left_anti").select(*keys).distinct().orderBy(*keys).collect():
        print(f"unmatched:{row.hub},{row.service}")
finally:
    spark.stop()`;
export const joinOutput = "NORTH:4,4,4\nSOUTH:4,2,2\nunmatched:SOUTH,standard";

export const readingJoin = note(
  "protect-shipment-grain",
  b(
    "Protect one row per shipment in a join",
    "Giữ mỗi vận đơn đúng một dòng khi nối bảng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A dispatch report starts from one row per shipment. It needs the planned distance from a route reference table whose key is the pair (hub, service). NORTH express and NORTH standard are different routes. Joining on hub alone can assign both distances to the same shipment. Joining on both keys still fails if the reference table has two rows for that pair.",
          "Báo cáo điều phối bắt đầu từ bảng có mỗi vận đơn một dòng. Cần thêm quãng đường dự kiến từ bảng tuyến, tra theo cặp (điểm trung chuyển, dịch vụ). NORTH express và NORTH standard là hai tuyến khác nhau. Chỉ nối theo điểm trung chuyển có thể gán cả hai quãng đường cho cùng một đơn. Nối theo cả hai trường vẫn sai nếu bảng tuyến có hai dòng cho một cặp.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [shipments.csv](${courseFiles}/shipments.csv) and [routes.csv](${courseFiles}/routes.csv) in the same working folder. Check shipment IDs and the route key before joining. Use a left join to keep every shipment, and a left anti join to list keys with no route. A synthetic match flag distinguishes a missing reference row from a known route whose distance was left blank.`,
            `Đặt [shipments.csv](${courseFiles}/shipments.csv) và [routes.csv](${courseFiles}/routes.csv) trong cùng thư mục. Kiểm tra mã vận đơn và khóa bảng tuyến trước khi nối. Nối trái để giữ toàn bộ vận đơn; dùng phép nối loại trừ bên trái để liệt kê các khóa không có tuyến. Cột đánh dấu khớp giúp phân biệt không tìm thấy tuyến với tìm thấy tuyến nhưng thiếu quãng đường.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            `| Shipment | Key used for the lookup | Found? | Distance (km) |
| --- | --- | --- | ---: |
| 001 | NORTH, express | Yes | 85 |
| 004 | SOUTH, standard | No | — |
| 005 | NORTH, standard | Yes | 195 |`,
            `| Vận đơn | Khóa tra tuyến | Tìm thấy? | Quãng đường (km) |
| --- | --- | --- | ---: |
| 001 | NORTH, express | Có | 85 |
| 004 | SOUTH, standard | Không | — |
| 005 | NORTH, standard | Có | 195 |`,
          )[lang],
          b(
            "The three values after each hub are shipments, matched route rows and available distances. NORTH matches all four shipments. SOUTH has four shipments but only the two express shipments match; two standard shipments are kept with null route fields. WEST is a reference route with no shipment in this extract.",
            "Ba số sau mỗi mã lần lượt là tổng số vận đơn, số đơn tìm thấy tuyến và số đơn có quãng đường. NORTH khớp cả bốn. SOUTH có bốn đơn nhưng chỉ hai đơn express khớp; hai đơn standard vẫn được giữ và các trường về tuyến để thiếu. WEST có tuyến trong bảng tra nhưng không có vận đơn trong tệp này.",
          )[lang],
          pythonFence(joinCode),
          outputFence(joinOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A blank distance does not erase a match",
          "Thiếu quãng đường không có nghĩa là không tìm thấy tuyến",
        ),
        variation: b(
          "Add SOUTH,standard with a blank distance. SOUTH now has four matched shipments but still only two available distances. Replacing the match count with COUNT(route_km) would incorrectly report two missing routes. A filter such as WHERE route_km > 0 after the join also drops both unmatched orders and matched orders with unknown distance; that result cannot stand in for the whole manifest. If routes have several versions, use the shipment timestamp and the version's effective period; check that at most one version can match each order. Even a correct grand total can hide missing and duplicate IDs, so check both coverage and rows per shipment.",
          "Thêm dòng SOUTH,standard nhưng để trống quãng đường. SOUTH có bốn đơn khớp tuyến, song vẫn chỉ hai đơn có quãng đường. Dùng COUNT(route_km) thay số khớp sẽ báo sai là hai đơn không có tuyến. Điều kiện như WHERE route_km > 0 sau khi nối còn loại cả đơn không khớp lẫn đơn khớp nhưng thiếu quãng đường; kết quả đó không thay được danh sách đầy đủ. Nếu có nhiều phiên bản tuyến, dùng thời điểm vận đơn và khoảng hiệu lực của từng phiên bản; kiểm tra mỗi đơn khớp tối đa một phiên bản. Ngay cả tổng số đúng cũng có thể che mất mã vắng mặt hoặc bị lặp, nên cần kiểm tra cả độ bao phủ và số dòng theo mã.",
        )[lang],
        practice: [
          b(
            "Copy routes.csv and append NORTH,express,120. Predict what the check will do. If you skipped that check but still joined on both keys, how many rows would the joined table contain?",
            "Sao chép routes.csv và thêm NORTH,express,120. Dự đoán bước kiểm tra sẽ làm gì. Nếu bỏ qua bước đó nhưng vẫn nối theo cả hai trường, bảng đã nối có bao nhiêu dòng?",
          ),
          b(
            "The check stops the pipeline. Two NORTH express shipments would each find two matches, so the original eight rows would become ten. A left join preserves left-side records, not necessarily the left-side row count.",
            "Bước kiểm tra dừng quy trình. Hai đơn NORTH express mỗi đơn khớp hai tuyến, nên tám dòng ban đầu thành mười. Nối trái giữ các bản ghi bên trái nhưng không bảo đảm giữ nguyên số dòng.",
          ),
        ],
        further: b(
          "Source: [Spark SQL join types](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html). Compare the left join report and the left anti join audit.",
          "Source (tiếng Anh): [Các kiểu nối trong Spark SQL](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html). So sánh bảng báo cáo nối trái với danh sách loại trừ dùng để đối chiếu.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which check prevents each shipment from unexpectedly matching more than one route?",
    "Kiểm tra nào ngăn một vận đơn bất ngờ khớp nhiều tuyến?",
  ),
  [
    b(
      "Ensure the route key (hub, service) is unique.",
      "Bảo đảm mỗi cặp (điểm trung chuyển, dịch vụ) chỉ có một dòng trong bảng tuyến.",
    ),
    b(
      "Check that both files were created on the same day.",
      "Kiểm tra hai tệp được tạo cùng ngày.",
    ),
    b(
      "Sort the final result by distance.",
      "Sắp xếp kết quả theo quãng đường.",
    ),
  ],
  { correct: 0, minutes: 32 },
);
