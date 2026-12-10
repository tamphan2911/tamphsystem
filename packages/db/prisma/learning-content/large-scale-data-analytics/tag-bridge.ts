import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const tagBridgeCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Audit shipment tag bridge")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    shipments = spark.createDataFrame([
        ("001", 6), ("002", 7), ("003", 0), ("004", 3), ("005", 9),
    ], "shipment_id STRING, packages INT")
    links = spark.createDataFrame([
        ("001", "cold"), ("001", "priority"), ("001", "cold"),
        ("002", "cold"), ("003", "priority"), ("005", "standard"), ("999", "cold"),
    ], "shipment_id STRING, tag STRING")
    # IDs, tags, and package counts are prevalidated; bridge links can repeat.
    if shipments.groupBy("shipment_id").count().where("count > 1").limit(1).count():
        raise ValueError("duplicate shipment key")
    unique = links.select("shipment_id", "tag").distinct()
    orphans = unique.join(shipments, "shipment_id", "left_anti")
    print(f"duplicate_links:{links.count() - unique.count()}")
    print(f"orphan_links:{orphans.count()}")
    tagged = shipments.join(unique, "shipment_id", "inner")
    per_tag = tagged.groupBy("tag").agg(F.count("*").alias("ships"), F.sum("packages").alias("pkg"))
    for row in per_tag.orderBy("tag").collect():
        print(f"tag,{row.tag}:{row.ships},{row.pkg}")

    for label, cohort in [
        ("any_tag", shipments.join(unique, "shipment_id", "left_semi")),
        ("no_tag", shipments.join(unique, "shipment_id", "left_anti")),
        ("all", shipments),
    ]:
        total = cohort.agg(F.count("*").alias("ships"), F.coalesce(F.sum("packages"), F.lit(0)).alias("pkg")).first()
        print(f"{label}:{total.ships},{total.pkg}")
finally:
    spark.stop()`;

export const tagBridgeOutput = `duplicate_links:1
orphan_links:1
tag,cold:2,13
tag,priority:2,6
tag,standard:1,9
any_tag:4,22
no_tag:1,3
all:5,25`;

export const readingTagBridge = note(
  "separate-tag-membership-from-shipment-totals",
  b(
    "Count overlapping tags without inflating shipment totals",
    "Đếm theo nhãn trùng nhau mà không làm tăng tổng vận đơn",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A shipment can be both cold and priority. Many shipments can also have the same tag, so a separate bridge stores one row per shipment-tag pair. A total for one tag is valid, but other tag totals may include the same shipment. The package count belongs to the shipment, not to each bridge link.",
          "Một vận đơn có thể vừa mang nhãn hàng lạnh vừa mang nhãn ưu tiên. Một nhãn cũng có thể gắn với nhiều vận đơn, nên dùng bảng liên kết có mỗi cặp (vận đơn, nhãn) một dòng. Tổng của từng nhãn vẫn hợp lệ, nhưng một vận đơn có thể xuất hiện trong tổng của nhiều nhãn. Số kiện thuộc về vận đơn, không thuộc riêng từng dòng gắn nhãn.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "The embedded fixture assumes shipment IDs, tag names and nonnegative package counts are already valid. Check one fact row per shipment, then deduplicate the bridge on both fields and report links that point to no shipment. An inner join gives one row per matched shipment-tag pair, so aggregate it only for the tag view. Use a semi join from shipments to count shipments with at least one tag once, and an anti join for the untagged cohort. Keep the overall total at shipment grain.",
            "Dữ liệu có sẵn giả định mã vận đơn, tên nhãn và số kiện không âm đã qua kiểm tra. Bảo đảm mỗi vận đơn chỉ có một dòng, bỏ lặp trong bảng liên kết theo cả hai trường rồi báo các dòng trỏ đến mã không có trong bảng vận đơn. Nối trong cho mỗi cặp khớp một dòng, nên chỉ tổng hợp bảng ấy để xem theo nhãn. Dùng nối bán phần từ bảng vận đơn để mỗi đơn có ít nhất một nhãn chỉ được tính một lần; dùng nối loại trừ để tìm đơn chưa có nhãn. Tổng chung phải tính trên bảng mỗi vận đơn một dòng.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Shipment 001 has six packages and belongs to cold and priority. The repeated cold link is removed, and the orphan 999 adds no packages. Cold has 13 packages and priority has six. Standard has nine, so those three tag totals add to 28, not the 22 packages on shipments with any tag. Untagged shipment 004 adds three packages to the overall total of 25. Shipment 003 still counts in priority even though it has zero packages.",
            "Đơn 001 có sáu kiện, mang cả nhãn hàng lạnh lẫn ưu tiên. Dòng gắn nhãn hàng lạnh bị lặp được bỏ; mã 999 không có vận đơn tương ứng nên không góp số kiện. Nhãn hàng lạnh có 13 kiện, ưu tiên có sáu, và tiêu chuẩn có chín. Cộng theo ba nhãn được 28 kiện, khác với 22 kiện nằm trên các đơn có ít nhất một nhãn. Đơn 004 chưa có nhãn, góp ba kiện vào tổng chung 25. Đơn 003 vẫn được đếm trong nhóm ưu tiên dù có 0 kiện.",
          )[lang],
          pythonFence(tagBridgeCode),
          outputFence(tagBridgeOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Overlapping membership is not an allocation",
          "Thuộc nhiều nhãn khác với phân bổ vào các nhóm",
        ),
        variation: b(
          "If the reporting question needs additive category totals, choose a single primary tag by a business rule or explicitly allocate quantities with a conservation check. Do not assign an equal split simply to make a chart sum. Conversely, if you are answering a membership question, arbitrary allocation would understate the cold workload whenever a cold shipment also has another tag.",
          "Nếu báo cáo cần các nhóm cộng lại đúng tổng, hãy chọn một nhãn chính theo quy tắc nghiệp vụ hoặc phân bổ số lượng theo quy tắc có kiểm tra tổng. Không nên tự chia đều chỉ để biểu đồ cộng đúng. Ngược lại, nếu cần biết mỗi nhóm có những đơn nào, tự phân bổ sẽ làm giảm sai khối lượng hàng lạnh khi một đơn lạnh còn mang nhãn khác.",
        )[lang],
        practice: [
          b(
            "Add (002, priority), then rerun. Which count changes, and which totals stay fixed?",
            "Thêm (002, priority) rồi chạy lại. Số đếm nào đổi, các tổng nào giữ nguyên?",
          ),
          b(
            "Priority becomes three shipments and 13 packages. Any-tag, no-tag and all-shipment totals stay unchanged because 002 already had a tag.",
            "Nhóm ưu tiên thành ba vận đơn, 13 kiện. Các tổng có nhãn, không nhãn và toàn bộ không đổi vì đơn 002 vốn đã có một nhãn.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html): Spark SQL join types. Compare inner, semi and anti joins. Identify which of the three returns right-side fields.",
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html): các kiểu nối trong Spark SQL (tiếng Anh). So kiểu nối trong, bán phần và loại trừ. Cho biết kiểu nào trả về cả cột bên phải.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A manager needs the package total for shipments with one or more tags. Which starting table should be summed?",
    "Quản lý cần tổng số kiện trên các đơn có ít nhất một nhãn. Nên cộng từ bảng nào?",
  ),
  [
    b(
      "Shipment rows selected by a semi join to the bridge.",
      "Các dòng vận đơn được giữ bằng phép nối bán phần với bảng liên kết.",
    ),
    b(
      "All shipment-tag rows after the inner join.",
      "Mọi dòng vận đơn-nhãn sau phép nối trong.",
    ),
    b(
      "The bridge alone, with one package counted for each link.",
      "Chỉ bảng liên kết, mỗi dòng tính một kiện.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
