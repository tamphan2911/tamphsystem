import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const clockCode = `from pyspark.sql import SparkSession, Window, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Compare cold-room queue windows")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    scans = spark.createDataFrame([
        ("A", "a1", 10, 4), ("A", "a2", 20, None), ("A", "a3", 30, 8),
        ("A", "a4", 40, 50), ("A", "a5", 40, 10), ("A", "a6", 75, 3),
        ("B", "b1", 12, 9), ("B", "b2", 40, 5),
    ], "zone STRING, event_id STRING, minute INT, waiting INT")
    by_row = Window.partitionBy("zone").orderBy("minute", "event_id").rowsBetween(-3, -1)
    by_clock = Window.partitionBy("zone").orderBy("minute").rangeBetween(-30, -1)

    results = scans.select(
        "zone", "event_id", "minute",
        F.count("*").over(by_row).alias("prior_rows"),
        F.count("waiting").over(by_row).alias("prior_values"),
        F.sum("waiting").over(by_row).alias("prior_sum"),
        F.count("*").over(by_clock).alias("clock_rows"),
        F.count("waiting").over(by_clock).alias("clock_values"),
        F.sum("waiting").over(by_clock).alias("clock_sum"),
    )
    def format_counts(rows, values, total):
        return f"{rows}/{values}/{total if total is not None else 'NA'}"

    for row in results.orderBy("zone", "minute", "event_id").collect():
        r = format_counts(row.prior_rows, row.prior_values, row.prior_sum)
        c = format_counts(row.clock_rows, row.clock_values, row.clock_sum)
        print(f"{row.zone},{row.event_id},{row.minute}:{r}|{c}")
finally:
    spark.stop()`;

export const clockOutput = `A,a1,10:0/0/NA|0/0/NA
A,a2,20:1/1/4|1/1/4
A,a3,30:2/1/4|2/1/4
A,a4,40:3/2/12|3/2/12
A,a5,40:3/2/58|3/2/12
A,a6,75:3/3/68|0/0/NA
B,b1,12:0/0/NA|0/0/NA
B,b2,40:1/1/9|1/1/9`;

export const readingClock = note(
  "compare-row-and-clock-windows",
  b(
    "Choose between the last three records and the last 30 minutes",
    "Chọn ba bản ghi trước hay 30 phút trước?",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A cold-room operator logs the number of carts waiting when a queue is checked. Checks bunch up during busy periods and may stop for half an hour. The last three records describe recent entries in the file. The last 30 minutes describe a fixed stretch of clock time, even if no checks took place. The two rules answer different questions before a staffing decision.",
          "Khi kiểm tra hàng chờ ở kho lạnh, nhân viên ghi số xe đẩy đang chờ. Lúc bận, họ kiểm tra liên tiếp; lúc khác có thể hơn nửa giờ không kiểm tra. Ba bản ghi trước cho biết những lần ghi gần nhất. Khoảng 30 phút trước là một khoảng thời gian cố định, dù trong đó không kiểm tra lần nào. Hai cách xem trả lời hai câu hỏi khác nhau trước khi bố trí thêm người.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run with the embedded queue observations. Partition by zone, and order the row window by whole minutes since shift start and by a unique event ID for a repeatable order at ties. The ID does not establish when a same-minute observation was known. The clock window uses the integer minute alone: at t use all records from t-30 through t-1, including the lower boundary but excluding every record stamped t. For both windows print records / measured values / sum of measured queue counts. The sum is useful for checking frame membership, not a count of distinct carts or a time-weighted average.",
            "Chạy với dữ liệu hàng chờ có sẵn. Tính riêng từng khu. Cửa sổ theo số dòng sắp theo số phút nguyên từ đầu ca, rồi theo mã bản ghi duy nhất để thứ tự không đổi khi trùng phút. Mã này không cho biết dữ liệu cùng phút đã có mặt lúc nào. Cửa sổ theo thời gian chỉ sắp theo phút: ở phút t, lấy từ t-30 đến t-1, kể cả mốc đầu nhưng bỏ mọi dòng mang phút t. Với mỗi cửa sổ, in số bản ghi / số bản ghi có số đo / tổng số xe qua các lần đo. Tổng này dùng để kiểm tra đã lấy đúng dòng, không phải số xe khác nhau hay số xe chờ trung bình theo thời gian.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "For zone A, event a5 (minute 40) sees a2, a3 and a4 in the previous three records. Only a3 and a4 are measured, so their sum is 8 + 50. Its previous 30 minutes instead contain a1, a2 and a3. Minute 10 is included; a4 is excluded with a5 because both occur in minute 40. Event a6 (minute 75) still has three previous records, but no checks from minute 45 through 74. Zone B remains separate.",
            "Ở khu A, trước a5 (phút 40) có ba dòng a2, a3 và a4. Chỉ a3 và a4 có số đo, tổng là 8 + 50. Còn trong 30 phút trước a5 có a1, a2 và a3. Phút 10 được tính; a4 bị loại cùng a5 vì cả hai mang phút 40. Đến a6 (phút 75), vẫn lấy được ba dòng trước nhưng không có lần kiểm tra nào từ phút 45 đến 74. Dữ liệu khu B được tính riêng.",
          )[lang],
          pythonFence(clockCode),
          outputFence(clockOutput),
        ].join("\n\n"),
        variationHeading: b(
          "An empty window is not a zero queue",
          "Không có lần đo không có nghĩa là không có xe chờ",
        ),
        variation: b(
          "An empty window gives zero records and an unknown sum. A window with only blank values has records but still no known sum. A window with a measured zero gives at least one measured value and can correctly sum to zero. In an operational decision, even a valid event-time window may include readings received after the decision; filter by receipt time as well if the input can arrive late.",
          "Cửa sổ rỗng có 0 bản ghi và chưa có tổng. Cửa sổ có toàn ô trống tuy có bản ghi nhưng cũng chưa có tổng. Nếu đo được số 0 thì có ít nhất một số đo và tổng có thể đúng bằng 0. Trong vận hành, cửa sổ theo thời điểm đo vẫn có thể chứa số liệu hệ thống nhận sau lúc ra quyết định; nếu dữ liệu có thể đến muộn, cần kiểm tra thêm thời điểm nhận.",
        )[lang],
        practice: [
          b(
            "Change a6 from minute 75 to minute 70. Rerun and compare its two windows. Why do both minute-40 observations now appear in one but not at its original time?",
            "Đổi a6 từ phút 75 thành phút 70. Chạy lại, so hai cửa sổ. Vì sao hai bản ghi phút 40 bây giờ xuất hiện trong cửa sổ theo thời gian, còn trước đó thì không?",
          ),
          b(
            "The row result stays 3/3/68. The time result changes from 0/0/NA to 2/2/60 because the lower boundary moves from minute 45 to minute 40, which is included.",
            "Kết quả theo dòng vẫn là 3/3/68. Kết quả theo thời gian đổi từ 0/0/NA thành 2/2/60 vì mốc đầu lùi từ phút 45 về phút 40, và mốc đầu được tính.",
          ),
        ],
        further: b(
          "Read [rowsBetween](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.Window.rowsBetween.html) and [rangeBetween](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.Window.rangeBetween.html). Explain why the bounded range here orders by a single numeric minute rather than by the ID as well.",
          "Đọc [rowsBetween](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.Window.rowsBetween.html) và [rangeBetween](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.Window.rangeBetween.html) (tiếng Anh). Giải thích vì sao cửa sổ thời gian có giới hạn ở đây chỉ sắp theo một cột phút dạng số, không thêm mã bản ghi.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "At minute 80, which earlier records enter the previous 30-minute window?",
    "Ở phút 80, những bản ghi nào thuộc cửa sổ 30 phút trước?",
  ),
  [
    b(
      "Minutes 50 through 79, at the same zone.",
      "Các phút từ 50 đến 79 trong cùng khu.",
    ),
    b(
      "The three previous rows regardless of time.",
      "Ba dòng trước, bất kể thời gian.",
    ),
    b(
      "Minutes 51 through 80, including peers at 80.",
      "Từ phút 51 đến 80, kể cả mọi dòng phút 80.",
    ),
  ],
  { correct: 0, minutes: 32 },
);
