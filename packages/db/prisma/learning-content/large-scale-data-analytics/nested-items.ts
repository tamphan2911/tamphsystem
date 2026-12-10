import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const nestedItemsCode = `from pathlib import Path
from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Reconcile nested load units")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    schema = "load_id STRING, declared_units INT, items ARRAY<STRUCT<sku: STRING, units: INT>>"
    uri = Path("nested-load-items.jsonl").resolve().as_uri()
    loads = spark.read.schema(schema).option("mode", "FAILFAST").json(uri)
    if loads.where("load_id IS NULL OR trim(load_id) = '' OR declared_units IS NULL OR declared_units < 0").limit(1).count():
        raise ValueError("invalid parent row")
    if loads.groupBy("load_id").count().where("count > 1").limit(1).count():
        raise ValueError("duplicate load ID")

    exploded = loads.select(
        "load_id", "declared_units", F.col("items").isNull().alias("items_unknown"),
        F.posexplode_outer("items").alias("position", "item"),
    )
    valid = (F.col("item.sku").isNotNull() &
             (F.length(F.trim("item.sku")) > 0) & (F.col("item.units") >= 0))
    audit = exploded.groupBy("load_id", "declared_units", "items_unknown").agg(
        F.count("position").alias("lines"),
        F.count(F.when(valid, 1)).alias("valid_lines"),
        F.sum(F.when(valid, F.col("item.units"))).alias("known_units"),
    )
    status = (F.when(F.col("items_unknown"), "unknown_list")
              .when(F.col("valid_lines") < F.col("lines"), "incomplete_lines")
              .when(F.coalesce("known_units", F.lit(0)) != F.col("declared_units"), "mismatch")
              .otherwise("ok"))
    for r in audit.withColumn("status", status).orderBy("load_id").collect():
        known = 0 if r.lines == 0 and not r.items_unknown else r.known_units
        print(f"{r.load_id}:{r.lines},{r.valid_lines},{known if known is not None else 'NA'},{r.status}")
finally:
    spark.stop()`;

export const nestedItemsOutput = `01:2,2,5,ok
02:0,0,0,ok
03:0,0,NA,unknown_list
04:2,1,4,incomplete_lines
05:2,2,4,mismatch
06:2,1,0,incomplete_lines`;

export const readingNestedItems = note(
  "audit-load-totals-after-expanding-items",
  b(
    "Expand line items without losing the parent audit",
    "Tách danh sách mặt hàng mà vẫn đối chiếu được cả chuyến",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Each load has one declared total (in units) and an array of items. The declared total belongs to the load, not to each item. Even two items with the same SKU are separate lines when they occupy different positions. An empty array confirms there were no items; a null array leaves the list unknown. A null inside an array has a position but supplies no usable item.",
          "Mỗi chuyến có tổng số đơn vị khai báo và một danh sách mặt hàng. Tổng khai báo tính cho cả chuyến, không tính riêng từng dòng hàng. Hai dòng cùng mã mặt hàng vẫn là hai dòng riêng nếu ở hai vị trí khác nhau. Danh sách rỗng xác nhận không có hàng; danh sách null nghĩa là chưa biết gồm những gì. Phần tử null trong danh sách vẫn có vị trí nhưng không có thông tin hàng để dùng.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Place [nested-load-items.jsonl](${courseFiles}/nested-load-items.jsonl) in the working folder. Validate parent IDs and declared counts before exploding. Use posexplode_outer so parents with an empty or missing list remain. Its synthetic row has a null position, unlike a real null item at a numbered position. Count positions for line count; a usable line has a nonblank SKU and a nonnegative measured quantity. Group back to the parent, keeping the declared total once, and flag unknown or incomplete contents before judging agreement.`,
            `Đặt [nested-load-items.jsonl](${courseFiles}/nested-load-items.jsonl) trong thư mục làm việc. Kiểm tra mã chuyến và tổng khai báo trước khi tách mảng. Dùng posexplode_outer để không mất chuyến có danh sách rỗng hoặc chưa có danh sách. Dòng giữ chỗ do hàm tạo không có số thứ tự; phần tử null thật vẫn nằm ở một vị trí có số. Đếm vị trí để biết số dòng hàng. Một dòng dùng được phải có mã mặt hàng không rỗng và số lượng đã ghi nhận, không âm. Nhóm lại theo chuyến, giữ tổng khai báo đúng một lần, rồi kiểm tra danh sách thiếu hoặc không đủ thông tin trước khi xét tổng có khớp không.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Read each row as lines, usable lines, known units, status. Load 01 has two COLD lines that add to five. Load 02 has no items, so its zero total is confirmed. Load 03 also yields no positions but its list is unknown. Load 04 has four known units, matching the declaration by coincidence; a second line still has no quantity. Load 06 also stays incomplete: its first array element is null, even though its second is a measured zero.",
            "Đọc mỗi dòng theo thứ tự: số dòng hàng, số dòng dùng được, số đơn vị đã biết và trạng thái. Chuyến 01 có hai dòng COLD cộng lại bằng năm. Chuyến 02 không có hàng nên xác nhận được tổng bằng 0. Chuyến 03 cũng không có vị trí nào nhưng danh sách chưa rõ. Chuyến 04 có bốn đơn vị đã biết, tình cờ bằng số khai báo; dòng thứ hai vẫn thiếu số lượng. Chuyến 06 cũng chưa đủ thông tin: phần tử đầu là null dù dòng thứ hai có số đo bằng 0.",
          )[lang],
          pythonFence(nestedItemsCode),
          outputFence(nestedItemsOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A total can agree before every line is known",
          "Tổng có thể khớp dù thông tin từng dòng chưa đủ",
        ),
        variation: b(
          "The partial sum is evidence of what was recorded, not a completed reconciliation. For a reporting aggregate, roll up the parent totals from the parent table, or from the one-row-per-load audit, not from the exploded rows. Array position identifies a line only within one particular version of a load; it is not a stable cross-version item ID.",
          "Tổng phần đã biết chỉ cho thấy những gì đã ghi nhận, chưa đủ để kết luận đối chiếu xong. Khi tổng hợp báo cáo, cộng tổng khai báo từ bảng chuyến hoặc bảng đối chiếu mỗi chuyến một dòng, không cộng từ bảng đã tách mặt hàng. Vị trí chỉ nhận diện dòng trong một phiên bản của chuyến, không phải mã ổn định giữa các phiên bản.",
        )[lang],
        practice: [
          b(
            "In load 04, replace the missing quantity with zero, then rerun with one instead. Compare the statuses.",
            "Ở chuyến 04, điền số lượng còn thiếu bằng 0 rồi chạy lại với số 1. So sánh hai trạng thái.",
          ),
          b(
            "Zero gives two usable lines and four units, so load 04 is ok. One gives five units against four declared, so it is a mismatch rather than incomplete.",
            "Điền 0 thì có hai dòng dùng được, tổng bốn đơn vị nên khớp. Điền 1 thì tổng là năm trong khi khai báo bốn, tức là không khớp chứ không còn thiếu thông tin.",
          ),
        ],
        further: b(
          "Read [PySpark posexplode_outer](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.posexplode_outer.html). Look for the difference between a null position and a numbered position containing a null value.",
          "Đọc [posexplode_outer của PySpark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.posexplode_outer.html) (tiếng Anh). Phân biệt dòng không có số vị trí với phần tử có số vị trí nhưng giá trị null.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Two item lines share a SKU. Does the audit count one line or two?",
    "Hai dòng hàng có chung mã mặt hàng. Bảng đối chiếu đếm một hay hai dòng?",
  ),
  [
    b(
      "Two, because their positions are different.",
      "Hai, vì chúng ở hai vị trí khác nhau.",
    ),
    b(
      "One, because SKU is always a unique item-line ID.",
      "Một, vì mã mặt hàng luôn xác định duy nhất dòng hàng.",
    ),
    b(
      "Zero, because repeated SKUs make quantities unusable.",
      "Không dòng nào, vì trùng mã thì không dùng được số lượng.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
