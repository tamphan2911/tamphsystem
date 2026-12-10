import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const rowContractCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Gate an output by typed rows and multiplicity")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")

def align(frame):
    expected_types = {"zone": "string", "bays": "int"}
    if len(frame.columns) != len(expected_types) or dict(frame.dtypes) != expected_types:
        raise ValueError("wrong output columns or types")
    return frame.select(*expected_types)

def describe(expected, candidate, name):
    # exceptAll is positional: select named columns in one order first.
    left, right = align(expected), align(candidate)
    unexpected = right.exceptAll(left).withColumn("side", F.lit("unexpected"))
    missing = left.exceptAll(right).withColumn("side", F.lit("missing"))
    evidence = missing.unionByName(unexpected)
    print(name)
    counts = evidence.groupBy("side", "zone", "bays").count()
    for row in counts.orderBy("side", "zone", "bays").collect():
        value = row.bays if row.bays is not None else "NA"
        print(f"{row.side},{row.zone},{value}:{row['count']}")
    print("gate:" + ("pass" if not counts.limit(1).count() else "fail"))

try:
    # Published shape is an anonymous list of active allocations, not one row per zone.
    expected = spark.createDataFrame([
        ("N", 0), ("N", 0), ("N", None), ("S", 2), ("S", 2),
    ], "zone STRING, bays INT")
    flawed = spark.createDataFrame([
        ("N", 0), ("N", None), ("N", None), ("S", 2), ("S", 2),
    ], "zone STRING, bays INT")
    for label, frame in [("expected", expected), ("candidate", flawed)]:
        r = frame.agg(F.count("*").alias("rows"), F.sum("bays").alias("total")).first()
        print(f"{label}:rows={r.rows},total={r.total}")
    describe(expected, flawed, "flawed")
    describe(expected, expected.select("bays", "zone").repartition(2), "reordered")
finally:
    spark.stop()`;

export const rowContractOutput = `expected:rows=5,total=4
candidate:rows=5,total=4
flawed
missing,N,0:1
unexpected,N,NA:1
gate:fail
reordered
gate:pass`;

export const readingRowContract = note(
  "gate-a-candidate-against-an-independent-row-contract",
  b(
    "Verify output rows when counts and totals match",
    "Đối chiếu từng loại dòng khi số dòng và tổng đều khớp",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A downstream file lists one row per active booking, but projects away booking IDs. Two bookings may therefore share the same visible pair (zone, bays). Removing a repeated pair now loses a legitimate allocation. A replacement of measured zero with null can leave both row count and sum unchanged. Verify the contents against a small reference made independently from the business rule, not from another run of the candidate program.",
          "Tệp đầu ra có mỗi lịch còn hiệu lực một dòng nhưng không xuất mã lịch. Vì vậy, hai lịch khác nhau có thể hiện ra cùng cặp (khu, số cửa). Bỏ một dòng giống nhau lúc này sẽ làm mất một lịch hợp lệ. Thay một số 0 đã ghi nhận bằng ô trống có thể vẫn giữ nguyên số dòng lẫn tổng. Hãy đối chiếu với bảng mẫu nhỏ lập riêng từ quy tắc nghiệp vụ, không lấy kết quả chạy lại chính chương trình đang kiểm tra làm đáp án.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run with the built-in expected and candidate tables. Their contract requires zone as a string and bays as an integer, with null allowed for an unknown bay count. Check the exact column names and data types, then align column order by name. Subtract observed rows from expected rows with exceptAll to find missing copies; reverse the subtraction to find unexpected copies. The gate passes only when both sides are empty. The tiny example collects its difference summary for display; a large audit should store the discrepancy table and fetch only a bounded sample.",
            "Chạy với bảng chuẩn và bảng cần kiểm tra có sẵn. Theo yêu cầu, khu là chuỗi, số cửa là số nguyên và được để trống khi chưa rõ. Kiểm tra đúng tên và kiểu cột, rồi sắp hai bảng về cùng thứ tự cột theo tên. Dùng exceptAll lấy bảng chuẩn trừ bảng cần kiểm tra để tìm số dòng bị thiếu của từng cặp; làm ngược lại để tìm số dòng thừa. Chỉ đạt khi cả hai phía đều rỗng. Ví dụ đưa bảng tóm tắt nhỏ về máy điều phối để in; khi làm dữ liệu lớn, lưu bảng sai lệch và chỉ lấy về một mẫu có giới hạn.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "The reference contains two copies of (N, 0) and one of (N, null). The candidate contains one zero and two blanks. They still have five rows and a total of four, and a comparison of distinct pairs would also miss the defect. The bidirectional difference identifies exactly one missing zero and one excess blank. The same correct rows in a different order, and with columns swapped, pass after the code aligns the columns by name.",
            "Bảng chuẩn có hai dòng (N, 0) và một dòng (N, null). Bảng cần kiểm tra có một dòng 0 và hai dòng trống. Cả hai vẫn có năm dòng, tổng bằng bốn, và nếu chỉ so các cặp khác nhau thì cũng bỏ sót lỗi. Phép trừ hai chiều tìm đúng một dòng số 0 bị thiếu và một dòng trống bị thừa. Bảng đúng dù đổi thứ tự dòng và đảo vị trí cột vẫn đạt sau khi sắp lại cột theo tên.",
          )[lang],
          pythonFence(rowContractCode),
          outputFence(rowContractOutput),
        ].join("\n\n"),
        variationHeading: b(
          "The contract only checks observable fields",
          "Chỉ kiểm tra được các trường có mặt trong đầu ra",
        ),
        variation: b(
          "If two distinct bookings have the same projected row, this audit cannot tell which contributed it. When attribution by booking matters, verify IDs before dropping them. In the demo the contract checks names and types, not every permissible business value. A real release should also validate input domain rules and use reference cases that catch unit conversions or wrong filters.",
          "Nếu hai lịch khác nhau tạo ra cùng dòng, bảng đối chiếu này không xác định được dòng thuộc lịch nào. Nếu cần truy theo mã, hãy kiểm tra mã trước khi bỏ cột. Ví dụ chỉ kiểm tra tên và kiểu cột, không kiểm tra mọi giá trị có hợp lệ theo nghiệp vụ hay không. Khi công bố thật, cần kiểm tra cả quy tắc giá trị đầu vào và dùng bảng chuẩn có trường hợp phát hiện sai đơn vị hoặc lọc nhầm.",
        )[lang],
        practice: [
          b(
            "Restore the missing (N, 0) by replacing one (N, null) in the candidate. Rerun. Then try passing the corrected frame with bays cast to STRING.",
            "Khôi phục dòng (N, 0) bằng cách thay một dòng (N, null) trong bảng cần kiểm tra, rồi chạy lại. Sau đó thử đưa cùng bảng đó vào hàm kiểm tra nhưng đổi cột bays sang STRING.",
          ),
          b(
            "The corrected row comparison passes. The string version fails the type check before comparing values, even if the printed numbers look identical.",
            "Bảng sửa đúng vượt qua phép so dòng. Bản dùng chuỗi bị từ chối ở bước kiểm tra kiểu, dù số nhìn trên màn hình có vẻ giống nhau.",
          ),
        ],
        further: b(
          "Read [PySpark exceptAll](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.exceptAll.html). Find the distinction between preserving duplicate copies and aligning columns by position.",
          "Đọc [exceptAll của PySpark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.exceptAll.html) (tiếng Anh). Phân biệt hai đặc điểm: giữ số lần lặp của dòng và so các cột theo vị trí.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Both tables contain a row (W, 0), but the expected table contains it twice and the candidate only once. What detects the defect?",
    "Cả hai bảng có dòng (W, 0), nhưng bảng chuẩn có hai dòng như vậy, bảng cần kiểm tra chỉ có một. Cách nào phát hiện lỗi?",
  ),
  [
    b(
      "Compare row copies with exceptAll after aligning the columns.",
      "Sắp hai bảng về cùng thứ tự cột rồi dùng exceptAll để so cả số lần lặp.",
    ),
    b(
      "Compare the set of distinct rows only.",
      "Chỉ so tập các dòng khác nhau.",
    ),
    b("Compare the sum of bays only.", "Chỉ so tổng số cửa."),
  ],
  { correct: 0, minutes: 33 },
);
