import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const chargeCode = `from pyspark.sql import SparkSession, Window, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Allocate an exact integer charge")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.sql.ansi.enabled", "true")
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    charges = spark.createDataFrame([("L1", 100), ("L2", 7), ("L3", 10), ("L4", 0)],
                                    "load STRING, charge LONG")
    weights = spark.createDataFrame([
        ("L1", "C", 1), ("L1", "A", 1), ("L1", "B", 1),
        ("L2", "A", 5), ("L2", "C", 0), ("L2", "B", 3),
        ("L3", "A", 0), ("L3", "B", 0), ("L4", "C", 1),
    ], "load STRING, category STRING, weight LONG")
    # Prevalidated: one nonnegative charge per load and unique categories with nonnegative weights.
    totals = weights.groupBy("load").agg(F.sum("weight").alias("weight_total"))
    ready = charges.join(totals, "load", "left").fillna(0, subset=["weight_total"])
    assigned = ready.where("weight_total > 0").join(weights, "load").selectExpr(
        "load", "category", "charge", "weight_total", "charge * weight AS numerator")
    base = assigned.selectExpr("load", "category", "charge",
                               "numerator DIV weight_total AS whole",
                               "numerator % weight_total AS remainder")
    within = Window.partitionBy("load")
    order = within.orderBy(F.desc("remainder"), "category")
    ranked = (base.withColumn("leftover", F.col("charge") - F.sum("whole").over(within))
              .withColumn("rank", F.row_number().over(order)))
    shares = ranked.withColumn("units", F.col("whole") + F.when(F.col("rank") <= F.col("leftover"), 1).otherwise(0))
    audit = ready.join(shares.groupBy("load").agg(F.sum("units").alias("allocated")), "load", "left")
    if audit.where("weight_total > 0 AND (allocated IS NULL OR charge <> allocated)").limit(1).count():
        raise ValueError("charge not conserved")
    for row in shares.orderBy("load", "category").collect():
        print(f"{row.load},{row.category}:{row.units}")
    for row in ready.where("weight_total = 0").orderBy("load").collect():
        print(f"{row.load}:unallocated,{row.charge}")
finally:
    spark.stop()`;

export const chargeOutput = `L1,A:34
L1,B:33
L1,C:33
L2,A:4
L2,B:3
L2,C:0
L4,C:0
L3:unallocated,10`;

export const readingChargeShares = note(
  "allocate-a-charge-without-losing-rounding-units",
  b(
    "Split an integer charge without losing rounding units",
    "Chia khoản phí theo số nguyên mà không lệch tổng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Allocate a shared load fee to categories by weight. Charges are already converted to the smallest unit the ledger stores; no decimals can be posted. Three equal shares of 100 cannot each be posted as 33, because that leaves one unit unposted. The method assigns the largest fractional remainders the first extra units, with a stable tie-break defined by the contract.",
          "Phân bổ phí chung của chuyến cho từng nhóm mặt hàng theo trọng số. Phí đã tính theo đơn vị nhỏ nhất sổ kế toán cho phép; không thể ghi số lẻ của đơn vị này. Chia đều 100 cho ba nhóm mà ghi mỗi nhóm 33 thì còn thiếu một đơn vị. Cách làm là cấp phần còn dư cho nhóm có phần lẻ lớn hơn trước, và quy định rõ cách xử lý nếu bằng nhau.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "The embedded inputs have one charge per load and one row per (load, category). Weights are nonnegative integers. Within each load, use charge × weight as the numerator and total weight as the denominator. Compute integer quotient and remainder; do not round floating-point shares. Add one unit to each of the first leftover categories when ordered by descending remainder and then category ID in ascending order. Check that allocated charges reconcile per load. If total weight is zero or no categories exist, report the whole charge as unallocated instead of inventing a split.",
            "Dữ liệu có sẵn gồm mỗi chuyến một khoản phí và mỗi cặp (chuyến, nhóm) một dòng. Trọng số là số nguyên không âm. Trong từng chuyến, lấy phí nhân trọng số từng nhóm làm tử số, lấy tổng trọng số làm mẫu số. Tính thương nguyên và số dư, không làm tròn tỷ lệ đã đổi sang số thực. Xếp số dư từ lớn xuống nhỏ, nếu bằng nhau thì xếp mã nhóm từ nhỏ đến lớn. Cấp thêm một đơn vị cho từng nhóm đứng đầu, đến khi hết phần còn lại. Kiểm tra tổng tiền phân bổ theo từng chuyến. Nếu tổng trọng số bằng 0 hoặc không có nhóm nào, ghi toàn bộ phí là chưa phân bổ thay vì tự đặt tỷ lệ.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "L1 gives each category 33 units initially. All remainders are 1, so A receives the last unit. For L2, the denominator is 8 and the numerators for A and B are 35 and 21. Their quotients are 4 and 2; B's remainder of 5 beats A's 3, giving B the final unit. Category C has zero weight and gets zero. L3 has no positive weights, so ten units are carried to the exception list. L4 has a real charge of zero and still gets a valid zero share.",
            "Ở L1, ban đầu mỗi nhóm được 33 đơn vị. Cả ba số dư đều bằng 1 nên A nhận đơn vị cuối. Với L2, mẫu số là 8, tử số của A và B lần lượt là 35 và 21. Thương nguyên là 4 và 2; số dư 5 của B lớn hơn số dư 3 của A nên B nhận đơn vị còn lại. C có trọng số 0 nên nhận 0. L3 không có trọng số dương nên đưa mười đơn vị vào danh sách chưa phân bổ. L4 có phí đúng bằng 0 nên vẫn tính được phần hợp lệ là 0.",
          )[lang],
          pythonFence(chargeCode),
          outputFence(chargeOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Decide who wins ties and check the number range",
          "Quy định cách xử lý khi bằng nhau và kiểm tra giới hạn số",
        ),
        variation: b(
          "The alphabetical tie-break is reproducible but can systematically favor the same category across many ties. Adopt a documented alternative if the business rule requires one. This lab uses bounded signed 64-bit integers and enables ANSI overflow errors so out-of-range products do not silently wrap. For larger inputs test numeric bounds or adopt a wider exact method before running allocations. Refunds and negative weights are outside the contract.",
          "Ưu tiên theo mã giúp chạy lại cho cùng kết quả, nhưng nếu thường xuyên bằng nhau thì một nhóm có thể luôn được ưu tiên. Nếu nghiệp vụ cần cách khác, hãy ghi rõ quy tắc. Bài dùng số nguyên có dấu 64 bit trong phạm vi nhỏ và bật chế độ ANSI để phép nhân vượt giới hạn báo lỗi. Với dữ liệu lớn, cần kiểm tra phạm vi hoặc chọn cách tính nguyên chính xác có phạm vi rộng hơn. Bài không áp dụng cho hoàn tiền hay trọng số âm.",
        )[lang],
        practice: [
          b(
            "Change the L2 charge from seven to six and run the code. Which category gets the leftover now?",
            "Đổi phí L2 từ bảy xuống sáu rồi chạy lại. Nhóm nào nhận đơn vị còn dư?",
          ),
          b(
            "A gets it: 30 divided by 8 gives quotient 3 and remainder 6; B has quotient 2 and remainder 2. The final shares are A=4, B=2, C=0.",
            "A nhận: 30 chia 8 được thương 3, dư 6; B có thương 2, dư 2. Kết quả là A=4, B=2, C=0.",
          ),
        ],
        further: b(
          "Read the arithmetic overflow section of [Spark ANSI compliance](https://spark.apache.org/docs/3.5.10/sql-ref-ansi-compliance.html). Explain why an overflow error is preferable to a wrapped charge in this audit.",
          "Xem mục tràn số trong [chế độ ANSI của Spark](https://spark.apache.org/docs/3.5.10/sql-ref-ansi-compliance.html) (tiếng Anh). Giải thích vì sao nên báo lỗi tràn số thay vì ghi một khoản phí đã bị đổi sai giá trị.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Whole shares add to 79 and the charge is 80. Who gets the remaining unit?",
    "Các phần nguyên cộng được 79 trong khi phí là 80. Đơn vị còn lại được cấp thế nào?",
  ),
  [
    b(
      "The largest remainder wins, using the declared tie-break if needed.",
      "Cấp cho nhóm có số dư lớn nhất; nếu bằng nhau thì dùng quy tắc đã nêu.",
    ),
    b(
      "The largest whole share always wins.",
      "Luôn cấp cho nhóm có phần nguyên lớn nhất.",
    ),
    b(
      "No one; the ledger can be short by one.",
      "Không cấp cho ai; sổ có thể thiếu một đơn vị.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
