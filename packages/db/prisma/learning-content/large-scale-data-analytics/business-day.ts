import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const businessDayCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Assign a local business date")
         .config("spark.sql.session.timeZone", "UTC")
         .config("spark.sql.timestampType", "TIMESTAMP_LTZ")
         .config("spark.sql.ansi.enabled", "true")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    events = spark.createDataFrame([
        ("SG1", "SGN", "2026-01-17T22:59:59Z"), ("SG2", "SGN", "2026-01-17T23:00:00Z"),
        ("NY1", "NYC", "2026-01-18T10:59:59Z"), ("NY2", "NYC", "2026-01-18T11:00:00Z"),
        ("NY3", "NYC", "2026-07-18T09:59:59Z"), ("NY4", "NYC", "2026-07-18T10:00:00Z"),
        ("NY5", "NYC", "2026-11-01T05:30:00Z"), ("NY6", "NYC", "2026-11-01T06:30:00Z"),
        ("U1", "UNK", "2026-01-18T11:00:00Z"),
    ], "event_id STRING, hub STRING, utc_text STRING")
    zones = spark.createDataFrame([("SGN", "Asia/Ho_Chi_Minh"), ("NYC", "America/New_York")],
                                  "hub STRING, zone STRING")
    joined = events.join(zones, "hub", "left")
    instant = F.to_timestamp("utc_text", "yyyy-MM-dd'T'HH:mm:ssX")
    local = F.from_utc_timestamp(instant, F.col("zone"))
    output = joined.withColumn("local_clock", F.date_format(local, "yyyy-MM-dd HH:mm:ss"))
    # UTC session arithmetic on a shifted clock label; do not persist it as an instant.
    output = output.withColumn("business_day", F.to_date(local - F.expr("INTERVAL 6 HOURS")))
    for r in output.orderBy("event_id").collect():
        print(f"{r.event_id}:{r.utc_text},{r.local_clock or 'NA'},{r.business_day or 'NA'}")
finally:
    spark.stop()`;

export const businessDayOutput = `NY1:2026-01-18T10:59:59Z,2026-01-18 05:59:59,2026-01-17
NY2:2026-01-18T11:00:00Z,2026-01-18 06:00:00,2026-01-18
NY3:2026-07-18T09:59:59Z,2026-07-18 05:59:59,2026-07-17
NY4:2026-07-18T10:00:00Z,2026-07-18 06:00:00,2026-07-18
NY5:2026-11-01T05:30:00Z,2026-11-01 01:30:00,2026-10-31
NY6:2026-11-01T06:30:00Z,2026-11-01 01:30:00,2026-10-31
SG1:2026-01-17T22:59:59Z,2026-01-18 05:59:59,2026-01-17
SG2:2026-01-17T23:00:00Z,2026-01-18 06:00:00,2026-01-18
U1:2026-01-18T11:00:00Z,NA,NA`;

export const readingBusinessDay = note(
  "assign-business-days-from-utc-events",
  b(
    "Assign a business date from a UTC event",
    "Xếp sự kiện UTC vào đúng ngày vận hành",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A hub reports a business day from 06:00 local time to just before 06:00 the following day. A midnight date in UTC is not the answer. Every event has an unambiguous UTC timestamp; a separate approved lookup supplies one IANA time-zone identifier per hub. New York changes its offset during the year, whereas Ho Chi Minh City uses the same offset in this fixture. A missing lookup must not be treated as UTC.",
          "Mỗi điểm tính một ngày vận hành từ 06:00 giờ địa phương đến trước 06:00 ngày hôm sau. Lấy ngày theo mốc nửa đêm UTC sẽ không đúng. Mỗi sự kiện có thời điểm UTC rõ ràng; bảng tra đã duyệt cho mỗi điểm một tên múi giờ IANA. New York đổi độ lệch so với UTC trong năm, còn Thành phố Hồ Chí Minh dùng cùng độ lệch trong dữ liệu này. Không tra được múi giờ thì không được tự coi giờ UTC là giờ địa phương.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run on the embedded rows. The Spark session uses UTC and an instant-bearing timestamp type. Parse the text with its explicit UTC marker; then convert by hub to a local clock label. Take the date after subtracting six clock hours from that label. With the pinned UTC session this is label arithmetic, not an elapsed-time calculation. Keep the original instant or text for ordering and traceability. The shifted value is only an intermediate label, not a replacement for the original timestamp.",
            "Chạy với dữ liệu có sẵn. Phiên Spark đặt theo UTC và dùng kiểu dấu thời gian biểu diễn một thời điểm cụ thể. Đọc chuỗi có ký hiệu UTC rõ ràng rồi chuyển sang nhãn giờ địa phương của từng điểm. Trừ sáu giờ trên nhãn đó rồi lấy phần ngày. Vì phiên Spark đã cố định theo UTC, phép trừ này dùng để đổi mốc ngày trên đồng hồ, không phải tính thời lượng thực tế. Giữ thời điểm hoặc chuỗi UTC ban đầu để sắp xếp và truy vết. Giá trị đã đổi chỉ là nhãn trung gian, không thay cho thời điểm gốc.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "SG1 is 05:59:59 on January 18 in Ho Chi Minh City, so it belongs to January 17. SG2 is exactly 06:00 and starts January 18. In New York that same local boundary is 11:00 UTC in the January example and 10:00 UTC in July. NY5 and NY6 have the same local label during the fall clock change but remain distinct UTC instants. U1 has no time-zone lookup; it stays visible with no assigned date.",
            "SG1 là 05:59:59 ngày 18 tháng 1 ở Thành phố Hồ Chí Minh, nên vẫn thuộc ngày vận hành 17 tháng 1. SG2 đúng 06:00 nên bắt đầu ngày 18. Ở New York, cùng mốc 06:00 địa phương ứng với 11:00 UTC trong ví dụ tháng 1 và 10:00 UTC trong tháng 7. NY5 và NY6 trùng giờ hiển thị khi đồng hồ lùi vào mùa thu, nhưng là hai thời điểm UTC khác nhau. U1 không có múi giờ tra được, nên vẫn giữ dòng và để trống ngày vận hành.",
          )[lang],
          pythonFence(businessDayCode),
          outputFence(businessDayOutput),
        ].join("\n\n"),
        variationHeading: b(
          "The shift date is a label, not a unique event key",
          "Ngày vận hành là nhãn phân nhóm, không phải khóa sự kiện",
        ),
        variation: b(
          "On seasonal clock-change days the time from one local cutoff to the next need not be exactly 24 elapsed hours. Do not subtract six hours from the original UTC instant and group by UTC date; the cutoff varies by site and season. Keep a dated zone lookup if reporting rules change, and define a separate policy for local timestamps that arrive with no offset during ambiguous or nonexistent hours.",
          "Vào ngày đổi giờ theo mùa, hai mốc chốt địa phương liên tiếp không nhất thiết cách nhau đúng 24 giờ thực. Không lấy thời điểm UTC trừ sáu giờ rồi nhóm theo ngày UTC; mốc chốt thay đổi theo điểm và mùa. Nếu quy tắc báo cáo có thể đổi, hãy lưu bảng múi giờ kèm thời gian hiệu lực. Cần quy định riêng nếu nguồn gửi giờ địa phương không kèm độ lệch trong khoảng giờ bị lặp hoặc không tồn tại.",
        )[lang],
        practice: [
          b(
            "Change the cutoff from 06:00 to 07:00. Which business dates change in the fixture?",
            "Đổi mốc bắt đầu ngày vận hành từ 06:00 thành 07:00. Những dòng nào đổi ngày?",
          ),
          b(
            "NY2, NY4 and SG2 move to the previous date because their local times are exactly 06:00. Other assigned dates stay the same; U1 is still unknown.",
            "NY2, NY4 và SG2 chuyển về ngày trước vì giờ địa phương đúng 06:00. Các ngày còn lại không đổi; U1 vẫn chưa xác định được.",
          ),
        ],
        further: b(
          "Read [from_utc_timestamp](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.from_utc_timestamp.html), especially its note on strings that carry a time-zone marker. The script parses the UTC text explicitly before applying the named-zone conversion.",
          "Đọc [from_utc_timestamp](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.from_utc_timestamp.html) (tiếng Anh), nhất là lưu ý về chuỗi có ký hiệu múi giờ. Đoạn mã đọc rõ thời điểm UTC trước khi đổi theo tên múi giờ.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Two UTC events display the same 01:30 during New York's fall clock change. Can the local label replace the UTC instant as a key?",
    "Hai sự kiện UTC cùng hiện 01:30 khi New York chỉnh đồng hồ lùi. Có thể dùng nhãn giờ địa phương thay thời điểm UTC trong khóa không?",
  ),
  [
    b(
      "No. Different instants can share that local clock label.",
      "Không. Hai thời điểm khác nhau có thể cho cùng nhãn giờ địa phương.",
    ),
    b(
      "Yes. A local clock label is always unique in a zone.",
      "Có. Trong một múi giờ, nhãn giờ địa phương luôn duy nhất.",
    ),
    b(
      "Yes, if their business dates agree.",
      "Có, nếu hai dòng có cùng ngày vận hành.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
