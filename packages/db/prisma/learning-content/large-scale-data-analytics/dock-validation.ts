import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const dockSpark = (
  name: string,
) => `from pyspark.sql import SparkSession, functions as F

spark = (
    SparkSession.builder.master("local[2]")
    .appName("${name}")
    .config("spark.sql.shuffle.partitions", 4)
    .config("spark.ui.enabled", "false")
    .getOrCreate()
)
spark.sparkContext.setLogLevel("ERROR")`;

export const dockSchema = "slot_id STRING, capacity INT, occupied INT";
export const dockCode = `${dockSpark("Dock capacity validation")}
try:
    slots = spark.createDataFrame([
        ("01", 10, 0), ("02", 10, None), ("03", 10, -1),
        ("04", 10, 12), ("05", None, 3), ("06", 0, 0),
        ("07", -2, None), ("08", 10, 10),
    ], "${dockSchema}")
    limit, used = F.col("capacity"), F.col("occupied")
    audit = slots.withColumn(
        "status",
        F.when((limit < 0) | (used < 0), "invalid")
        .when(limit.isNull() | used.isNull(), "unknown")
        .when(used > limit, "over_capacity")
        .otherwise("within_capacity"),
    )
    for row in audit.orderBy("slot_id").collect():
        print(f"{row.slot_id}:{row.status}")

    totals = audit.agg(
        F.count("*").alias("all_slots"),
        F.count(F.when(F.col("status").isin("over_capacity", "within_capacity"), 1))
        .alias("assessable"),
        F.count(F.when(F.col("status") == "over_capacity", 1)).alias("over"),
    ).first()
    print(f"assessable:{totals.assessable}/{totals.all_slots}")
    print(f"over_among_assessable:{totals.over}/{totals.assessable}" if totals.assessable
          else "over_among_assessable:NA")
finally:
    spark.stop()`;

export const dockOutput = `01:within_capacity
02:unknown
03:invalid
04:over_capacity
05:unknown
06:within_capacity
07:invalid
08:within_capacity
assessable:4/8
over_among_assessable:1/4`;

export const readingDock = note(
  "classify-dock-capacity-with-nulls",
  b(
    "Tell missing measurements from invalid ones",
    "Phân biệt số đo bị thiếu và số đo sai",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A distribution center reviews dock occupancy over eight time slots. The two fields are number of positions available (capacity) and number occupied (occupied), both counts of pallet positions. A closed dock can legitimately have capacity zero. A count below zero is invalid, but a measured count above capacity can indicate a real overflow; the operations team wants to see it, not discard it as bad data.",
          "Một trung tâm phân phối kiểm tra tình trạng sử dụng cửa xuất hàng trong tám khung giờ. Hai cột là số chỗ đặt pallet được bố trí (capacity) và số chỗ đang dùng (occupied). Cửa đóng có thể có sức chứa bằng 0. Số âm là dữ liệu sai, nhưng số chỗ đang dùng vượt sức chứa có thể là tình trạng quá tải thật; nhóm vận hành cần thấy trường hợp đó chứ không muốn loại nó như dữ liệu lỗi.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run this script with its built-in rows. Define an order for the checks: a known negative makes the row invalid even if the other number is missing. Otherwise a missing value makes the comparison impossible. Compare occupancy against capacity only after both checks. Keep the two input columns unchanged for the audit. Report coverage out of all slots and overflow out of assessable slots, because the two rates answer different questions.",
            "Chạy đoạn mã với dữ liệu có sẵn. Kiểm tra theo thứ tự: nếu đã biết một số là âm thì dòng đó sai, dù ô còn lại bị thiếu. Nếu không có số âm mà lại thiếu một giá trị, chưa thể kết luận có quá tải hay không. Chỉ so với sức chứa sau hai bước trên. Giữ nguyên hai cột đầu vào để còn đối chiếu. Tính tỷ lệ có thể đánh giá trên mọi khung giờ, còn tỷ lệ quá tải chỉ tính trên các khung giờ đủ dữ liệu hợp lệ; hai tỷ lệ trả lời hai câu hỏi khác nhau.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Slot 02 has no occupancy reading, so it is unknown. Slot 07 also has no reading, but its capacity is known to be negative, so it is invalid. Slot 06 records two actual zeros. Slot 04 has two usable readings and is the only observed overflow. Only four of the eight slots can be assessed. One in four of those assessed slots overflowed; this is not an estimate of the overflow rate among all eight slots unless additional assumptions are justified.",
            "Khung 02 thiếu số chỗ đang dùng nên chưa kết luận được. Khung 07 cũng thiếu số đó, nhưng sức chứa đã biết là âm nên dòng này sai. Khung 06 có hai giá trị 0 thực sự. Khung 04 có đủ hai số hợp lệ và là trường hợp quá tải duy nhất quan sát được. Chỉ bốn trong tám khung giờ đủ điều kiện đánh giá. Một trong bốn khung đó quá tải; chưa thể dùng tỷ lệ này cho cả tám khung nếu không có thêm căn cứ.",
          )[lang],
          pythonFence(dockCode),
          outputFence(dockOutput),
        ].join("\n\n"),
        variationHeading: b(
          "What if every reading is missing?",
          "Nếu không khung giờ nào có số đo?",
        ),
        variation: b(
          "Try filling null occupancy with 0 inside the comparison and see what happens to slot 02. It would be reported as within capacity, even though nobody observed it. SQL predicates also need care: a filter keeps only true, so negating an overflow comparison does not bring back unknown rows. Keep a separate status column. If assessable is zero, print NA for overflow among assessable; zero overflows observed does not establish a zero rate.",
          "Thử coi ô trống ở cột occupied là 0 khi so sánh. Khung 02 sẽ bị xếp vào nhóm không quá tải dù chưa hề có số đo. Bộ lọc SQL cũng chỉ giữ điều kiện đúng: phủ định điều kiện quá tải không làm các dòng chưa rõ xuất hiện trở lại. Hãy giữ cột trạng thái riêng. Nếu không có khung nào đánh giá được, in NA cho tỷ lệ quá tải; chưa quan sát được ca nào không có nghĩa là tỷ lệ bằng 0.",
        )[lang],
        practice: [
          b(
            "Change slot 05 to have capacity 0 and occupancy 3. Rerun the code. Which label changes, and what happens to the denominators?",
            "Đổi khung 05 thành sức chứa 0 và số chỗ đang dùng 3. Chạy lại: trạng thái nào đổi và hai mẫu số thay đổi ra sao?",
          ),
          b(
            "Slot 05 changes to over_capacity. Coverage becomes 5/8 and overflows among assessable slots become 2/5. All eight slots still belong in the audit.",
            "Khung 05 chuyển sang quá tải. Tỷ lệ có thể đánh giá thành 5/8, còn tỷ lệ quá tải trong số khung đánh giá được thành 2/5. Bảng kiểm tra vẫn giữ đủ tám khung.",
          ),
        ],
        further: b(
          "Read comparison operators and WHERE in [Spark SQL null semantics](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html). Use the truth table to explain why a known negative still makes the invalid test true if the other field is null.",
          "Xem phần toán tử so sánh và WHERE trong [Quy tắc xử lý NULL của Spark SQL](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html) (tiếng Anh). Dựa vào bảng chân trị, giải thích vì sao một số âm đã biết vẫn đủ để kết luận dòng sai dù trường kia bị thiếu.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Capacity is missing and occupancy is minus one. How does this policy label the row?",
    "Thiếu sức chứa, còn số chỗ đang dùng là âm một. Quy tắc trên xếp dòng này vào nhóm nào?",
  ),
  [
    b(
      "Invalid: the negative count is already known.",
      "Dữ liệu sai: đã biết có một số đếm âm.",
    ),
    b(
      "Unknown: any null overrides all other evidence.",
      "Chưa rõ: cứ có ô trống thì bỏ qua mọi thông tin còn lại.",
    ),
    b(
      "Over capacity: replace the missing capacity with zero.",
      "Quá tải: thay sức chứa còn thiếu bằng 0.",
    ),
  ],
  { correct: 0, minutes: 33 },
);
