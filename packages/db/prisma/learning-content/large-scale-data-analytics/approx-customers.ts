import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const approxCustomersCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Validate approximate customer counts")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")

def decision(value, limit):
    return "review" if value >= limit else "hold"

try:
    source = spark.range(7000, numPartitions=4)
    records = source.select(
        F.when(F.col("id") < 6000, "NORTH")
         .when(F.col("id") < 6900, "SOUTH").otherwise("EAST").alias("hub"),
        F.when(F.col("id") < 6000, F.format_string("N-%05d", F.col("id") % 2000))
         .when((F.col("id") < 6900) & (F.col("id") % 3 != 0),
               F.format_string("S-%05d", F.col("id") % 300)).alias("customer"),
    )
    report = records.groupBy("hub").agg(
        F.count("*").alias("rows"), F.count("customer").alias("identified"),
        F.count_distinct("customer").alias("exact"),
        F.approx_count_distinct("customer", 0.10).alias("wide"),
        F.approx_count_distinct("customer", 0.02).alias("tight"),
    )
    thresholds = {"EAST": 1, "NORTH": 2000, "SOUTH": 210}
    expected = {"EAST": 0, "NORTH": 2000, "SOUTH": 200}
    for row in sorted(report.collect(), key=lambda r: r.hub):
        assert row.exact == expected[row.hub]
        limit = thresholds[row.hub]
        print(f"{row.hub}:identified={row.identified}/{row.rows};exact={row.exact};threshold={limit}")
        for name, estimate in [("rsd10", row.wide), ("rsd02", row.tight)]:
            if row.exact == 0:
                print(f"  {name}:estimate={estimate};relative_error=NA;decision=unknown")
                continue
            error = 100 * (estimate - row.exact) / row.exact
            result = decision(estimate, limit)
            parity = "same" if result == decision(row.exact, limit) else "changed"
            print(f"  {name}:estimate={estimate};relative_error={error:+.2f}%;decision={result},{parity}")
finally:
    spark.stop()`;

export const approxCustomersOutput = `EAST:identified=0/100;exact=0;threshold=1
  rsd10:estimate=0;relative_error=NA;decision=unknown
  rsd02:estimate=0;relative_error=NA;decision=unknown
NORTH:identified=6000/6000;exact=2000;threshold=2000
  rsd10:estimate=1898;relative_error=-5.10%;decision=hold,changed
  rsd02:estimate=1991;relative_error=-0.45%;decision=hold,changed
SOUTH:identified=600/900;exact=200;threshold=210
  rsd10:estimate=199;relative_error=-0.50%;decision=hold,same
  rsd02:estimate=198;relative_error=-1.00%;decision=hold,same`;

export const readingApproxCustomers = note(
  "audit-approximate-distinct-counts",
  b(
    "Validate an approximate customer count before using it",
    "Kiểm định số khách ước lượng trước khi dùng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "As customer IDs accumulate, an exact distinct count can require substantial state. Spark's approximate distinct count uses a sketch instead of storing all keys. A smaller relative standard deviation setting requests higher precision, not a guaranteed maximum error for each hub. Compare both observed errors and the decisions they produce.",
          "Khi số mã khách tăng, đếm không trùng chính xác có thể tốn nhiều bộ nhớ trung gian. Phép đếm gần đúng của Spark dùng cấu trúc tóm tắt thay vì giữ mọi khóa. Giảm mức độ lệch chuẩn tương đối là yêu cầu ước lượng chính xác hơn, không phải cam kết sai số tối đa cho từng điểm. Hãy so cả sai số quan sát được lẫn quyết định từ kết quả đó.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "The code creates its own dispatch table with repeated customer IDs and partial coverage. NORTH has 6,000 dispatches and 2,000 known IDs; SOUTH has 900 dispatches, 600 identified, with 200 known IDs; EAST has no usable customer IDs. An analyst reviews staffing when a known customer count reaches the hub's threshold. Compute the exact answer and two sketches on the same rows, then compare signed relative error and whether the threshold verdict changes. Do not divide by zero or take a staffing decision for EAST from unknown customer IDs.",
            "Chương trình tự tạo bảng vận đơn có mã khách lặp và có đơn thiếu mã. NORTH có 6.000 đơn và 2.000 mã không trùng; SOUTH có 900 đơn, 600 đơn có mã, thuộc 200 mã không trùng; EAST không có mã khách dùng được. Nhóm phân tích sẽ xem lại nhân sự khi số khách đã biết đạt ngưỡng riêng của từng điểm. Tính số chính xác và hai ước lượng trên cùng dữ liệu rồi so sai số tương đối có dấu và kết luận tại ngưỡng. Không chia cho 0 hoặc dùng các đơn thiếu mã ở EAST để quyết định nhân sự.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(approxCustomersCode),
          outputFence(approxCustomersOutput),
          b(
            "NORTH's exact result is on the review boundary. The tighter estimate is only 0.45% low but reverses the decision anyway. Both SOUTH estimates give the same decision as the exact count, even though the tighter setting produces greater observed absolute error in this slice. EAST shows zero known customers, not evidence of zero customers.",
            "Kết quả chính xác của NORTH nằm ngay ngưỡng cần xem lại. Ước lượng với tham số chặt hơn chỉ thấp hơn 0,45% nhưng vẫn đảo kết luận. Hai ước lượng tại SOUTH đều cho cùng kết luận với số đếm chính xác, dù tham số chặt hơn lại cho sai số tuyệt đối lớn hơn trong nhóm này. EAST không có khách đã biết, chứ không có bằng chứng là không có khách.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "Benchmark an approximation against exact counts on multiple representative periods and sizes. Near a consequential threshold, run an exact check on the relevant slice under a rule agreed in advance. Never add final approximate counts from overlapping batches.",
          "Hãy kiểm định phép gần đúng bằng số đếm chính xác ở nhiều kỳ và quy mô đại diện. Nếu số liệu gần ngưỡng có hệ quả, tính chính xác trên phần dữ liệu liên quan theo quy tắc đã thống nhất trước. Không cộng các ước lượng cuối của các lô chứa mã trùng nhau.",
        )[lang],
        practice: [
          b(
            "Raise NORTH's review threshold to 2,001. Rerun. Which outputs depend on the policy and which depend only on the data and estimator?",
            "Tăng ngưỡng xem lại của NORTH lên 2.001 rồi chạy lại. Phần nào đổi theo quy tắc, phần nào chỉ phụ thuộc dữ liệu và phương pháp ước lượng?",
          ),
          b(
            "The exact count remains 2,000, so its policy verdict changes to hold. Estimates and their relative errors remain the same. Recheck the reported agreement of each approximate verdict against the new exact verdict.",
            "Số đếm chính xác vẫn là 2.000 nên kết luận theo ngưỡng chuyển sang chưa cần xem. Ước lượng và sai số tương đối không đổi. Hãy đối chiếu kết luận của mỗi phép ước lượng với kết luận chính xác mới.",
          ),
        ],
        further: b(
          "Read [Spark's approximate distinct-count reference](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.approx_count_distinct.html) for the precision parameter.",
          "Xem [tài liệu Spark về đếm không trùng gần đúng](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.approx_count_distinct.html) để tra tham số độ chính xác.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What does a smaller relative standard deviation setting guarantee about this threshold decision?",
    "Mức độ lệch chuẩn tương đối nhỏ hơn bảo đảm gì về kết luận tại ngưỡng?",
  ),
  [
    b(
      "It requests higher precision, but does not guarantee the same decision as the exact count.",
      "Nó yêu cầu độ chính xác cao hơn, nhưng không bảo đảm kết luận giống số đếm chính xác.",
    ),
    b(
      "It guarantees that the estimate is never below the exact count.",
      "Nó bảo đảm ước lượng không bao giờ thấp hơn số đếm chính xác.",
    ),
    b(
      "It repairs missing customer IDs before counting.",
      "Nó bổ sung các mã khách bị thiếu trước khi đếm.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
