import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark } from "./joins";

export const clockCoverageCode = `${startSpark("Audit scheduled cold-room checks")}
from pyspark.sql import Window

try:
    schedule = read_csv("cold-room-schedule.csv",
                        "zone STRING, start_minute INT, end_minute INT, step_minutes INT")
    observed = read_csv("cold-room-observations.csv", "zone STRING, minute INT, waiting INT")
    if schedule.where("""zone IS NULL OR start_minute IS NULL OR end_minute IS NULL
                         OR step_minutes IS NULL OR step_minutes <= 0
                         OR start_minute < 0 OR end_minute > 1440 OR start_minute >= end_minute""").limit(1).count():
        raise ValueError("invalid schedule")
    prior = (Window.partitionBy("zone").orderBy("start_minute", "end_minute")
             .rowsBetween(Window.unboundedPreceding, -1))
    overlap = schedule.withColumn("prior_end", F.max("end_minute").over(prior))
    if overlap.where(F.col("start_minute") < F.col("prior_end")).limit(1).count():
        raise ValueError("overlapping schedules")
    if observed.where("""zone IS NULL OR minute IS NULL OR minute < 0
                         OR minute >= 1440 OR waiting < 0""").limit(1).count():
        raise ValueError("invalid observation")
    keys = ["zone", "minute"]
    if observed.groupBy(*keys).count().where("count > 1").limit(1).count():
        raise ValueError("duplicate observation")

    expected = schedule.select("zone", "start_minute", "end_minute", F.explode(F.sequence(
        F.col("start_minute"), F.col("end_minute") - 1, F.col("step_minutes")
    )).alias("minute"))
    audited = expected.join(observed.withColumn("arrived", F.lit(True)), keys, "left")
    summary = audited.groupBy("zone", "start_minute", "end_minute").agg(
        F.count("*").alias("expected_count"),
        F.count("arrived").alias("arrived_count"),
        F.count("waiting").alias("measured_count"),
    )
    for r in summary.orderBy("zone", "start_minute").collect():
        missing = r.expected_count - r.arrived_count
        blank = r.arrived_count - r.measured_count
        print(f"{r.zone},{r.start_minute}-{r.end_minute}:"
              f"{r.expected_count},{missing},{blank},{r.measured_count}")
    for r in observed.join(expected, keys, "left_anti").orderBy(*keys).collect():
        print(f"unscheduled:{r.zone},{r.minute}")
finally:
    spark.stop()`;

export const clockCoverageOutput = `COLD-A,0-30:3,0,1,2
COLD-A,30-55:5,3,0,2
COLD-B,5-25:2,1,0,1
COLD-C,0-12:3,3,0,0
unscheduled:COLD-A,55
unscheduled:COLD-B,16`;

export const readingClockCoverage = note(
  "audit-coverage-against-changing-check-schedules",
  b(
    "Find missing readings when the check schedule changes",
    "Tìm các lần thiếu số đo khi lịch kiểm tra thay đổi",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "To audit scheduled checks rather than queue behavior, start from the roster of expected slots. COLD-A checks every ten minutes at first, then every five minutes after minute 30. COLD-C is scheduled but sends no rows at all. A report built only from observed records cannot detect that entire silent zone.",
          "Muốn kiểm tra việc thực hiện lịch, hãy bắt đầu từ danh sách các mốc phải kiểm tra, không phải từ số xe trong hàng chờ. COLD-A lúc đầu kiểm tra mỗi mười phút, sau đó chuyển sang mỗi năm phút từ phút 30. COLD-C có lịch nhưng không gửi dòng nào. Nếu chỉ tổng hợp dữ liệu đã nhận, báo cáo sẽ bỏ sót cả khu COLD-C.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [cold-room-schedule.csv](${courseFiles}/cold-room-schedule.csv) and [cold-room-observations.csv](${courseFiles}/cold-room-observations.csv) in the same working folder. Times are whole minutes in a single day. Each interval includes its start and excludes its end. Generate expected minutes with sequence and explode. Reject overlaps, including duplicate intervals, and reject duplicate observation keys before joining. Match exact (zone, minute) pairs; a row one minute off is unscheduled, not silently snapped to the nearest slot. Use a marker for arrival and count non-null values separately.`,
            `Đặt [cold-room-schedule.csv](${courseFiles}/cold-room-schedule.csv) và [cold-room-observations.csv](${courseFiles}/cold-room-observations.csv) trong cùng thư mục. Các mốc là phút nguyên trong một ngày. Mỗi đoạn lịch tính phút đầu, không tính phút cuối. Dùng sequence và explode để tạo danh sách mốc. Trước khi nối, từ chối đoạn lịch chồng lấn (kể cả hai đoạn giống nhau) và mã lần đo bị trùng theo cặp (khu, phút). Chỉ nối khi khớp đúng cặp này; bản ghi lệch một phút thuộc nhóm ngoài lịch, không tự làm tròn về mốc gần nhất. Đánh dấu dòng đã nhận và đếm riêng số dòng có số đo.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Read each summary as expected, no record, record with blank value, measured. COLD-A at 0–30 has slots 0, 10 and 20. All arrive but minute 10 is blank, and the observed zero at minute 20 counts as measured. At 30–55, only minutes 30 and 40 arrive out of 30, 35, 40, 45 and 50. Minute 55 is the exclusive end and appears on the unscheduled list. Every scheduled COLD-C slot is absent, not blank. The three outcome counts add up to the number expected in each interval.",
            "Đọc bốn số theo thứ tự: phải kiểm tra, không nhận được dòng, nhận dòng nhưng thiếu số đo, có số đo. Đoạn 0–30 của COLD-A có ba mốc 0, 10 và 20. Hệ thống nhận đủ ba dòng, nhưng phút 10 thiếu số đo; số 0 ở phút 20 vẫn tính là có số đo. Trong đoạn 30–55, chỉ nhận được dòng phút 30 và 40 trong năm mốc 30, 35, 40, 45 và 50. Phút 55 là mốc cuối không được tính nên nằm trong danh sách ngoài lịch. Mọi mốc của COLD-C đều không nhận được dòng, chứ không phải nhận dòng trống. Cộng ba nhóm kết quả luôn bằng số mốc phải kiểm tra của từng đoạn.",
          )[lang],
          pythonFence(clockCoverageCode),
          outputFence(clockCoverageOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Do not infer the plan from the sample",
          "Không suy ra lịch từ dữ liệu đã nhận",
        ),
        variation: b(
          "Expanding a very long schedule at fine resolution can create a large table. Restrict the audit to a reporting horizon first and forecast row counts from interval and step. Here a one-day bound keeps it small. If devices can report slightly early or late, write a separate matching rule with maximum tolerance and one observation per slot; the exact-key result is not evidence of equipment failure.",
          "Tạo mốc cho lịch quá dài và quá dày có thể sinh bảng rất lớn. Hãy giới hạn kỳ báo cáo trước, rồi dự tính số dòng từ độ dài từng đoạn và khoảng cách giữa các lần kiểm tra. Ví dụ này giới hạn trong một ngày. Nếu thiết bị có thể gửi sớm hoặc muộn vài phút, cần quy tắc ghép riêng với độ lệch tối đa và mỗi mốc chỉ nhận một bản ghi. Kết quả không khớp phút chính xác chưa chứng minh thiết bị hỏng.",
        )[lang],
        practice: [
          b(
            "Append COLD-A,45,0 to the observations, rerun, and identify the changed counts. Then add the same row again and rerun to test the audit gate.",
            "Thêm dòng COLD-A,45,0 vào tệp quan sát rồi chạy lại: những số đếm nào đổi? Thêm đúng dòng ấy lần nữa và chạy lại để thử bước kiểm tra đầu vào.",
          ),
          b(
            "The second COLD-A interval changes to 5,2,0,3. The duplicate run stops before reporting: two rows for one minute would inflate arrival counts.",
            "Đoạn thứ hai của COLD-A đổi thành 5,2,0,3. Lần có dòng trùng phải dừng trước khi lập báo cáo: hai dòng cho cùng một phút sẽ làm tăng sai số lần nhận.",
          ),
        ],
        further: b(
          "Read [Spark sequence](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.sequence.html). Explain why inclusive sequence bounds require an upper limit of end_minute - 1 here.",
          "Đọc [hàm sequence của Spark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.sequence.html) (tiếng Anh). Giải thích vì sao hàm tính cả mốc giới hạn nếu rơi đúng bước, nên ở đây cận trên phải là end_minute - 1.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A zone has five scheduled slots. It sends only one record, containing a measured zero. What should the audit show?",
    "Một khu có năm mốc theo lịch, chỉ gửi một dòng với số đo bằng 0. Bảng kiểm tra phải ghi gì?",
  ),
  [
    b(
      "Four missing records, zero blanks and one measured value.",
      "Bốn mốc không có dòng, không có dòng trống và một mốc có số đo.",
    ),
    b(
      "Five missing records since there are no positive readings.",
      "Năm mốc không có dòng vì không có số đo dương.",
    ),
    b(
      "One blank and no record of the other slots.",
      "Một dòng trống, không ghi nhận các mốc còn lại.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
