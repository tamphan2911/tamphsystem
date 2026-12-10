import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const intervalCode = `from pyspark.sql import SparkSession, Window, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Union overlapping interruptions")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    logs = spark.createDataFrame([
        ("N", 20, 25), ("N", 0, 10), ("N", 2, 4), ("N", 8, 12),
        ("N", 12, 15), ("N", 12, 15), ("S", 3, 9), ("S", 9, 10),
    ], "hub STRING, start_min INT, end_min INT")
    if logs.where("hub IS NULL OR trim(hub) = '' OR start_min IS NULL OR end_min IS NULL OR start_min < 0 OR end_min <= start_min").limit(1).count():
        raise ValueError("invalid interruption interval")
    unique = logs.distinct()
    order = Window.partitionBy("hub").orderBy("start_min", "end_min")
    earlier = order.rowsBetween(Window.unboundedPreceding, -1)
    through_here = order.rowsBetween(Window.unboundedPreceding, Window.currentRow)
    tagged = (unique.withColumn("prior_end", F.max("end_min").over(earlier))
              .withColumn("new_span", F.when(F.col("prior_end").isNull() |
                                           (F.col("start_min") > F.col("prior_end")), 1).otherwise(0))
              .withColumn("span", F.sum("new_span").over(through_here)))
    merged = (tagged.groupBy("hub", "span")
              .agg(F.min("start_min").alias("minutes_from"), F.max("end_min").alias("minutes_to"))
              .withColumn("minutes", F.col("minutes_to") - F.col("minutes_from")))
    raw = logs.groupBy("hub").agg(F.sum(F.col("end_min") - F.col("start_min")).alias("raw_minutes"))
    covered = merged.groupBy("hub").agg(F.sum("minutes").alias("covered_minutes"))
    for row in merged.orderBy("hub", "minutes_from").collect():
        print(f"{row.hub}:[{row.minutes_from},{row.minutes_to})={row.minutes}")
    for row in raw.join(covered, "hub").orderBy("hub").collect():
        print(f"{row.hub}:raw={row.raw_minutes},covered={row.covered_minutes}")
finally:
    spark.stop()`;

export const intervalOutput = `N:[0,15)=15
N:[20,25)=5
S:[3,10)=7
N:raw=27,covered=20
S:raw=7,covered=7`;

export const readingIntervalCoverage = note(
  "merge-interruptions-without-double-counting-minutes",
  b(
    "Merge overlapping intervals before counting minutes",
    "Gộp các khoảng chồng nhau trước khi tính số phút",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Shift staff report interruption intervals for each hub. The same lost minute can be reported by several people, so adding the lengths answers a different question from how long the hub was interrupted. Each record uses [start, end) in whole minutes since the same shift began. A minute belongs to the interval if it is at least start and less than end. Adjacent intervals are merged because there is no uncovered minute between them.",
          "Nhân viên báo các khoảng gián đoạn ở từng điểm. Nhiều người có thể báo cùng một phút bị gián đoạn, nên cộng thời lượng từng dòng không cho biết điểm thực sự gián đoạn bao lâu. Mỗi dòng dùng khoảng [bắt đầu, kết thúc), tính bằng phút nguyên từ đầu cùng một ca. Phút đầu được tính, phút kết thúc không tính. Hai khoảng liền nhau được gộp vì giữa chúng không có phút trống.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Validate the intervals, remove exact repeated triples for the union, and order by start then end within each hub. For each row compare its start with the greatest end of all earlier rows. Start a new span only when the row falls strictly after that maximum, or when there are no earlier rows. A cumulative sum labels the spans. Collapse each span to its earliest start and latest end, then add the merged lengths. The script also prints the uncorrected sum from the raw reports for comparison.",
            "Kiểm tra khoảng thời gian, bỏ dòng lặp đúng cả ba trường để tính phần thời gian thực, rồi sắp theo mốc đầu và mốc cuối trong từng điểm. So mốc đầu của mỗi dòng với mốc cuối lớn nhất trong tất cả các dòng đứng trước. Chỉ mở khoảng mới khi mốc đầu nằm sau hẳn mốc lớn nhất ấy, hoặc khi chưa có dòng nào trước đó. Cộng dồn cờ mở khoảng để đánh số nhóm. Mỗi nhóm lấy mốc đầu nhỏ nhất và mốc cuối lớn nhất, sau đó cộng thời lượng các khoảng đã gộp. Mã cũng in tổng chưa xử lý từ các dòng gốc để đối chiếu.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "N has [0,10), a nested [2,4), and [8,12). The third overlaps the first even though it starts after the second ends. Looking only at the previous row would falsely split it. [12,15) joins the same span; its duplicate adds nothing. [20,25) is separate. N has 27 minutes when reports are added, but only 20 distinct interrupted minutes.",
            "N có [0,10), khoảng [2,4) nằm bên trong, và [8,12). Khoảng thứ ba chồng khoảng đầu dù bắt đầu sau khi khoảng thứ hai kết thúc. Chỉ nhìn dòng liền trước sẽ tách nhầm. [12,15) nối liền vào cùng khoảng; dòng lặp của nó không làm tăng thời lượng. [20,25) đứng riêng. Cộng các dòng báo cáo ở N được 27 phút, nhưng thực tế chỉ có 20 phút gián đoạn không trùng.",
          )[lang],
          pythonFence(intervalCode),
          outputFence(intervalOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Do not merge across people, equipment, or shifts by accident",
          "Không gộp nhầm giữa các thiết bị, người hoặc ca",
        ),
        variation: b(
          "The sample measures hub-wide interruption coverage during one shift. If the metric is downtime per conveyor, partition by conveyor as well and state whether overlapping conveyors count separately in the final total. Do not join unrelated shifts that each start their clock at minute zero. A hub absent from the log is not proven to have zero downtime without a complete shift roster and reporting evidence.",
          "Ví dụ tính thời gian cả điểm có gián đoạn trong cùng một ca. Nếu cần thời gian dừng của từng băng chuyền, hãy tính riêng theo mã băng chuyền và nói rõ khi tổng hợp có cộng riêng các phút trùng giữa hai băng chuyền hay không. Không gộp các ca khác nhau cùng bắt đầu đếm từ phút 0. Một điểm không có dòng báo cáo chưa chắc không gián đoạn nếu chưa kiểm tra đủ lịch ca và tình trạng gửi dữ liệu.",
        )[lang],
        practice: [
          b(
            "Add (N, 14, 21). Rerun. What happens to the gap and to N's two totals?",
            "Thêm (N, 14, 21) rồi chạy lại. Khoảng trống và hai tổng của N thay đổi thế nào?",
          ),
          b(
            "The new interval bridges the gap. N becomes [0,25), with raw total 34 and distinct coverage 25.",
            "Khoảng mới nối qua phần trống. N gộp thành [0,25), tổng theo dòng là 34 và thời lượng không trùng là 25.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.Window.rowsBetween.html): PySpark rowsBetween. Compare the frame ending at -1 with the frame that includes the current row.",
          "[Source](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.Window.rowsBetween.html): rowsBetween của PySpark (tiếng Anh). So cửa sổ dừng ở -1 với cửa sổ có tính dòng hiện tại.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which comparison detects whether [8,12) connects to earlier intervals [0,10) and [2,4)?",
    "Cách so nào cho biết [8,12) nối với hai khoảng trước [0,10) và [2,4)?",
  ),
  [
    b(
      "Compare 8 with 10, the greatest earlier end.",
      "So 8 với 10, mốc cuối lớn nhất của các khoảng trước.",
    ),
    b(
      "Compare 8 only with 4, the previous row's end.",
      "Chỉ so 8 với 4, mốc cuối dòng liền trước.",
    ),
    b(
      "Compare 12 with both earlier start values and add all lengths.",
      "So 12 với cả hai mốc đầu rồi cộng mọi thời lượng.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
