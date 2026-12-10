import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const approxRankCode = `from math import ceil, floor
from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Check rank error and a minute threshold")
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    frame = spark.range(1000, numPartitions=4).select(
        F.when(F.col("id") < 899, 10)
         .when(F.col("id") < 990, 100).alias("minutes")
    ).cache()
    measured = frame.where(F.col("minutes").isNotNull())
    n = measured.count()
    total = frame.count()
    # Use the same sample-quantile rule for the exact and approximate runs.
    target = 0.9
    exact, = measured.approxQuantile("minutes", [target], 0)
    print(f"coverage:{n}/{total};exact_p90={int(exact)}")

    for error in (0.1, 0.05, 0.005):
        result, = measured.approxQuantile("minutes", [target], error)
        check = measured.agg(
            F.count(F.when(F.col("minutes") < result, 1)).alias("less"),
            F.count(F.when(F.col("minutes") <= result, 1)).alias("at_most"),
        ).first()
        first, last = check.less + 1, check.at_most
        low, high = floor((target - error) * n), ceil((target + error) * n)
        overlap = max(first, low) <= min(last, high)
        decision = "review" if result > 30 else "hold"
        parity = "same" if (result > 30) == (exact > 30) else "changed"
        print(f"eps={error}:value={int(result)};ranks={first}-{last};"
              f"allowed={low}-{high};rank_check={overlap};decision={decision},{parity}")

    empty = frame.where(F.col("minutes").isNull()).approxQuantile("minutes", [target], 0.05)
    print(f"all_missing:{empty}")
finally:
    spark.stop()`;

export const approxRankOutput = `coverage:990/1000;exact_p90=10
eps=0.1:value=100;ranks=900-990;allowed=792-990;rank_check=True;decision=review,changed
eps=0.05:value=10;ranks=1-899;allowed=841-941;rank_check=True;decision=hold,same
eps=0.005:value=10;ranks=1-899;allowed=886-896;rank_check=True;decision=hold,same
all_missing:[]`;

export const readingApproxRank = note(
  "validate-a-quantile-by-rank-and-decision",
  b(
    "Separate percentile rank accuracy from the error in minutes",
    "Phân biệt sai số hạng phân vị với chênh lệch số phút",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A rank guarantee constrains where a returned value falls in the sorted observations. It does not constrain the number of minutes between values around that rank. A small rank shift can cross a large jump in a delivery distribution and reverse an operational decision.",
          "Giới hạn sai số hạng chỉ cho biết giá trị trả về nằm ở đâu trong dãy số đo đã sắp. Nó không giới hạn chênh lệch số phút giữa các giá trị quanh hạng đó. Chỉ lệch vài vị trí có thể vượt qua một bước nhảy lớn trong phân bố thời gian giao và làm đổi quyết định vận hành.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Spark creates 1,000 dispatches: 899 measured at 10 minutes, 91 at 100, and 10 unmeasured. This lesson uses Spark's sample quantile with relativeError=0 for the reference, not the linearly interpolated percentile from the previous lesson. On measured rows only, check whether the returned value's tied rank interval overlaps the allowed rank band. Count durations strictly below the returned value and at or below it to find the first and last one-based positions. The staffing rule in this example is review if p90 exceeds 30 minutes.",
            "Spark tạo 1.000 đơn: 899 đơn đo được 10 phút, 91 đơn đo được 100 phút và 10 đơn chưa đo. Bài lấy phân vị theo giá trị quan sát của Spark với relativeError=0 làm mốc, không dùng phân vị nội suy tuyến tính ở bài trước. Chỉ xét các đơn có số đo; kiểm tra khoảng hạng của các giá trị bằng kết quả có giao với dải hạng cho phép không. Đếm số phút nhỏ hơn và số phút không vượt kết quả để tìm vị trí đầu và cuối, đánh số từ 1. Ví dụ này yêu cầu xem lại nhân sự nếu p90 vượt 30 phút.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(approxRankCode),
          outputFence(approxRankOutput),
          b(
            "The tied value 10 occupies ranks 1 to 899. The exact p90 is 10. At error 0.1, the observed approximate value is 100 and passes the rank check, even though it reverses the staffing verdict. At 0.05, the result is 10, but the allowed band still extends past the jump. Only the narrowest band in this run ends before it. An all-missing slice yields an empty quantile result, not zero minutes.",
            "Giá trị 10 lặp từ hạng 1 đến hạng 899. p90 chính xác là 10. Với sai số 0,1, phép gần đúng trả 100 và vẫn thỏa kiểm tra hạng, dù làm đảo kết luận nhân sự. Với 0,05, kết quả là 10 nhưng dải hạng cho phép vẫn vượt qua bước nhảy. Chỉ dải hẹp nhất trong lần chạy này kết thúc trước đó. Nhóm thiếu mọi số đo có kết quả phân vị rỗng, không phải 0 phút.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "For this two-value fixture, inspect which measured values are admissible at the documented rank bounds. If they straddle the decision threshold, compute an exact reference or tighten the method until the verdict is stable. Outside this controlled case, changing partitioning can alter the approximate result. Do not promise a fixed minute error from a rank parameter.",
          "Với dữ liệu chỉ có hai giá trị, hãy xem giá trị quan sát nào nằm trong dải hạng theo tài liệu. Nếu các giá trị đó nằm ở hai phía của ngưỡng quyết định, tính mốc chính xác hoặc siết phương pháp đến khi kết luận ổn định. Ngoài bài thử này, đổi phân vùng có thể làm kết quả gần đúng đổi. Không suy giới hạn số phút sai từ tham số về hạng.",
        )[lang],
        practice: [
          b(
            "Change the loop to include relativeError=0.01. Compute its upper rank bound, then run. Does the allowed band still overlap the slower value's ranks?",
            "Thêm relativeError=0.01 vào vòng lặp. Tính hạng cao nhất cho phép rồi chạy. Dải hạng còn giao với các hạng của giá trị giao chậm không?",
          ),
          b(
            "The upper bound is 901, so ranks 900 and 901 are admissible and can carry 100 minutes. If the current estimator returns 10 anyway, do not mistake an observed verdict for a guaranteed one under that rank band.",
            "Hạng cao nhất là 901; hạng 900 và 901 vẫn được phép và có thể mang giá trị 100 phút. Nếu lần này phép ước lượng vẫn trả 10, đừng coi kết luận quan sát được là bảo đảm cho mọi kết quả trong dải hạng đó.",
          ),
        ],
        further: b(
          "See [Spark approxQuantile](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrameStatFunctions.approxQuantile.html) for the rank guarantee and null handling.",
          "Xem [approxQuantile của Spark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrameStatFunctions.approxQuantile.html) để tra giới hạn hạng và cách xử lý null.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What can an admissible rank guarantee tell you about error in minutes?",
    "Việc hạng nằm trong giới hạn cho phép nói được gì về sai số tính bằng phút?",
  ),
  [
    b(
      "Nothing directly; inspect the measured values around the admissible ranks.",
      "Không cho biết trực tiếp; cần xem các số phút quanh những hạng được phép.",
    ),
    b(
      "The minute error is always less than the rank tolerance multiplied by 100.",
      "Sai số phút luôn nhỏ hơn mức sai số hạng nhân 100.",
    ),
    b(
      "The p90 can be treated as an average of all measured minutes.",
      "Có thể dùng p90 như trung bình mọi số phút đã đo.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
