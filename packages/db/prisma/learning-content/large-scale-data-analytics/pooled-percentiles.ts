import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const pooledPercentileCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Pool durations before calculating percentiles")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    samples = [
        ("NORTH", "A", 2), ("NORTH", "A", 4), ("NORTH", "A", None),
        ("NORTH", "B", 16), ("NORTH", "B", 18), ("NORTH", "B", 20), ("NORTH", "B", 22),
        ("SOUTH", "A", 0), ("SOUTH", "A", 0), ("SOUTH", "B", 12), ("SOUTH", "B", 12),
        ("EAST", "A", None), ("EAST", "B", None),
    ]
    rows = spark.createDataFrame(samples, "hub STRING, batch STRING, minutes INT")
    local = rows.groupBy("hub", "batch").agg(
        F.count("minutes").alias("n"), F.percentile("minutes", 0.5).alias("median"),
    )
    wrong = local.groupBy("hub").agg(F.avg("median").alias("unweighted"),
        (F.sum(F.col("median") * F.col("n")) / F.sum("n")).alias("weighted"))

    pooled = rows.groupBy("hub").agg(F.count("*").alias("dispatches"),
        F.count("minutes").alias("measured"),
        F.percentile("minutes", 0.5).alias("median"),
        F.percentile("minutes", 0.9).alias("p90"))
    # A whole-minute histogram is an exact mergeable state for these data.
    bins = rows.where(F.col("minutes").isNotNull()).groupBy("hub", "minutes").count()
    from_bins = bins.groupBy("hub").agg(F.percentile("minutes", 0.5, F.col("count")).alias("bin_median"),
                                        F.percentile("minutes", 0.9, F.col("count")).alias("bin_p90"))
    report = pooled.join(wrong, "hub").join(from_bins, "hub", how="left")
    for row in sorted(report.collect(), key=lambda r: r.hub):
        assert (row.median, row.p90) == (row.bin_median, row.bin_p90)
        stats = (row.median, row.p90, row.unweighted, row.weighted)
        values = ",".join("NA" if value is None else f"{value:.1f}" for value in stats)
        print(f"{row.hub}:{row.measured}/{row.dispatches};median,p90,mean_of_medians,weighted_medians={values}")
finally:
    spark.stop()`;

export const pooledPercentileOutput = `EAST:0/2;median,p90,mean_of_medians,weighted_medians=NA,NA,NA,NA
NORTH:6/7;median,p90,mean_of_medians,weighted_medians=17.0,21.0,11.0,13.7
SOUTH:4/4;median,p90,mean_of_medians,weighted_medians=6.0,12.0,6.0,6.0`;

export const readingPooledPercentiles = note(
  "calculate-percentiles-from-pooled-data",
  b(
    "Recalculate a percentile after combining batches",
    "Gộp dữ liệu trước khi tính lại phân vị",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A median describes order in a distribution, not a term that can be added across batches. Even a weighted average of batch medians generally fails to recover the pooled median. Compare those shortcuts with an exact percentile computed on observations and an exact percentile computed from frequencies.",
          "Trung vị phụ thuộc thứ tự các giá trị, không phải số có thể cộng giữa các lô. Ngay cả trung bình có trọng số của các trung vị theo lô cũng thường không ra trung vị chung. Hãy so hai cách tính tắt với phân vị chính xác tính từ từng số đo và từ bảng tần số.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Use the embedded synthetic table. Ignore null durations for percentiles but keep their dispatches in coverage. A duration of zero is measured. Spark's exact percentile here sorts the measured minutes and uses linear interpolation at index (n - 1) times p, with zero-based indices. The histogram has one row per (hub, minute); its frequency argument tells Spark how often that minute occurs.",
            "Dùng bảng mô phỏng có sẵn. Bỏ số phút null khi tính phân vị, nhưng vẫn tính các đơn đó ở mẫu số để báo mức độ có số đo. Số phút bằng 0 vẫn là số đo. Hàm phân vị chính xác của Spark sắp các số phút rồi nội suy tuyến tính tại vị trí (n - 1) nhân p, đánh số từ 0. Bảng tần số có mỗi cặp (điểm, số phút) một dòng; đối số tần số cho Spark biết số phút đó lặp bao nhiêu lần.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(pooledPercentileCode),
          outputFence(pooledPercentileOutput),
          b(
            "NORTH's six measured durations in order are 2, 4, 16, 18, 20 and 22. The median lies halfway between 16 and 18; p90 lies halfway between 20 and 22. Batch medians are 3 and 19, so neither their plain mean of 11 nor their weighted mean of about 13.7 is the answer. SOUTH's medians happen to average to the true pooled median. EAST has no measured duration, so both percentiles are undefined.",
            "NORTH có sáu số đo xếp theo thứ tự: 2, 4, 16, 18, 20 và 22. Trung vị nằm giữa 16 và 18; p90 nằm giữa 20 và 22. Trung vị riêng của hai lô là 3 và 19, nên trung bình thường 11 và trung bình có trọng số khoảng 13,7 đều không đúng. Tại SOUTH, trung bình các trung vị tình cờ bằng trung vị chung. EAST không có số đo nên không tính được cả hai phân vị.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "An exact frequency table is compact only when the number of distinct values is manageable. Do not round fine-grained times into whole minutes and still call the result exact for the original values. For large, high-cardinality groups, an approximate percentile may be appropriate if you verify its accuracy for the decision. Compare definitions as well as numbers: different quantile routines may use a different interpolation or rank rule.",
          "Bảng tần số chính xác chỉ gọn khi số giá trị khác nhau còn vừa phải. Không làm tròn số đo chi tiết thành phút nguyên rồi gọi kết quả là chính xác cho dữ liệu gốc. Với nhóm lớn có nhiều giá trị khác nhau, có thể dùng phân vị gần đúng nếu đã kiểm tra sai số phù hợp quyết định. Cần so cả định nghĩa: các hàm phân vị có thể khác cách chọn hạng hoặc nội suy.",
        )[lang],
        practice: [
          b(
            "Give NORTH batch A a duration of 0 in place of its null. Predict the new measured count, median, and p90. Then run the code.",
            "Đổi thời gian null của NORTH lô A thành 0. Dự đoán số có số đo, trung vị và p90 mới rồi chạy mã để kiểm tra.",
          ),
          b(
            "Coverage becomes 7/7. The median is now the fourth value, 16. The 90th percentile lies 0.4 of the way from 20 to 22, giving 20.8 minutes. Raw and frequency-based calculations must still agree.",
            "Mức độ có số đo thành 7/7. Trung vị là giá trị thứ tư, bằng 16. Phân vị 90 nằm ở 0,4 đoạn từ 20 đến 22, bằng 20,8 phút. Tính từ dòng gốc và từ tần số vẫn phải khớp.",
          ),
        ],
        further: b(
          "Check [exact Spark percentile](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.percentile.html) for the frequency argument; compare the separate [percentile_approx API](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.percentile_approx.html) when exploring trade-offs.",
          "Tra [percentile chính xác của Spark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.percentile.html) để xem đối số tần số; tham khảo riêng [percentile_approx](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.percentile_approx.html) khi cân nhắc phương án gần đúng.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which stored information is sufficient to recover these exact pooled percentiles?",
    "Thông tin lưu trữ nào đủ để tính lại đúng các phân vị chung trong bài?",
  ),
  [
    b(
      "The frequency of each exact measured minute, merged by addition.",
      "Tần số của từng giá trị số phút chính xác, gộp bằng phép cộng.",
    ),
    b(
      "Only the median and number of rows for each batch.",
      "Chỉ trung vị và số dòng của từng lô.",
    ),
    b(
      "Only the total on-time count and number of batches.",
      "Chỉ tổng số đúng hẹn và số lô.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
