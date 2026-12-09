import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark } from "./joins";

export const scannerPattern =
  "^SCAN id=([0-9]{1,8}) hub=([A-Z]{2,10}) status=([A-Z_]{2,20}) hours=(NA|-?[0-9]{1,6})$";

export const rawTextCode = `${startSpark("Scanner console intake")}
pattern = "${scannerPattern}"
try:
    lines = spark.read.text(Path("scanner-console.txt").resolve().as_uri())
    raw = lines.select(F.col("value").alias("raw"))
    parsed = raw.select(
        "raw",
        F.regexp_extract("raw", pattern, 1).alias("shipment_id"),
        F.regexp_extract("raw", pattern, 2).alias("hub"),
        F.regexp_extract("raw", pattern, 3).alias("status"),
        F.regexp_extract("raw", pattern, 4).alias("hours_text"),
    ).withColumn(
        "hours",
        F.when(~F.col("hours_text").isin("", "NA"), F.col("hours_text").cast("int")),
    )
    classified = parsed.withColumn(
        "reason",
        F.when(F.col("shipment_id") == "", "not_a_scan")
        .when(~F.col("status").isin("DELIVERED", "IN_TRANSIT"), "unknown_status")
        .when(F.col("hours") < 0, "negative_hours")
        .when((F.col("status") == "DELIVERED") & F.col("hours").isNull(), "missing_delivery_hours")
        .otherwise("accepted"),
    )
    summary = classified.groupBy("reason").count().orderBy("reason").collect()
    assert sum(row["count"] for row in summary) == lines.count()
    for row in summary:
        print(f"{row.reason}:{row['count']}")
    rejected = classified.where(F.col("reason") != "accepted").orderBy("raw").limit(2)
    for row in rejected.select("reason", "raw").collect():
        print(f"{row.reason} | {row.raw}")
finally:
    spark.stop()`;

export const rawTextOutput = [
  "accepted:5",
  "missing_delivery_hours:1",
  "negative_hours:1",
  "not_a_scan:2",
  "unknown_status:1",
  "negative_hours | SCAN id=009 hub=NORTH status=DELIVERED hours=-3",
  "missing_delivery_hours | SCAN id=010 hub=SOUTH status=DELIVERED hours=NA",
].join("\n");

export const readingRawText = note(
  "parse-scanner-console",
  b(
    "Extract scan records from raw console text",
    "Tách bản ghi quét từ nhật ký dạng văn bản",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A scanner console mixes operational messages and delivery events. Unlike the JSON Lines export, it has no field names the file reader can parse automatically. The intake first asks whether the entire line fits the agreed text format. Only then can a business rule tell whether the event is usable. Preserve the original line so a teammate can reproduce the decision.",
          "Nhật ký máy quét có cả thông báo vận hành lẫn bản ghi giao hàng. Khác với tệp JSON Lines, trình đọc không tự tách được các trường trong văn bản này. Trước hết kiểm tra cả dòng có đúng mẫu đã thống nhất không. Sau đó mới áp dụng quy tắc nghiệp vụ để xem có dùng được bản ghi không. Giữ dòng gốc để đồng nghiệp đối chiếu kết quả.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [scanner-console.txt](${courseFiles}/scanner-console.txt) in the working directory. Spark reads one text line into a string column called value. Use a pattern anchored at both ends, with separate groups for ID, hub, status and hours. Keep ID as text. The \`NA\` token means no recorded hours; zero is a measurement. The six-digit limit keeps the cast within integer range in this training format. Route unmatched lines to an audit rather than treating their fields as null measurements.`,
            `Đặt [scanner-console.txt](${courseFiles}/scanner-console.txt) vào thư mục làm việc. Spark đọc mỗi dòng văn bản vào một ô chuỗi tên value. Dùng mẫu kiểm tra từ đầu đến cuối dòng và tách riêng mã, điểm trung chuyển, trạng thái, số giờ. Giữ mã dưới dạng chuỗi. Ký hiệu \`NA\` nghĩa là không có số giờ; số 0 vẫn là số đo. Mẫu bài tập giới hạn phần số ở sáu chữ số để chuyển được sang kiểu số nguyên. Dòng không đúng mẫu đưa vào báo cáo kiểm tra, không coi đó là vận đơn thiếu thời gian.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "There are ten lines. The connection warning and the clock-error line do not fit the scan format. Of the remaining eight, three violate business rules and five are accepted. The printed reject sample is limited to two lines so that a large operational extract is not brought back to the driver. This sample is sorted for repeatability, not chosen to estimate the frequency of rejection.",
            "Tệp có mười dòng. Dòng cảnh báo kết nối và dòng clock-error không đúng mẫu bản ghi quét. Trong tám dòng còn lại, ba dòng sai quy tắc nghiệp vụ và năm dòng được nhận. Mã chỉ in minh họa hai dòng bị loại để không đưa cả tệp lớn về driver. Hai dòng được sắp thứ tự để chạy lại cho cùng kết quả, không dùng chúng để ước lượng tần suất lỗi.",
          )[lang],
          pythonFence(rawTextCode),
          outputFence(rawTextOutput),
        ].join("\n\n"),
        variationHeading: b(
          "An accepted record need not be a measured delivery",
          "Bản ghi được nhận chưa chắc có số đo giao hàng",
        ),
        variation: b(
          "The in-transit record 004 is accepted without hours. Record 000 has a valid measured duration of zero. If the application later reports on-time deliveries, it still needs a promised duration and a delivered status. The intake only determines whether this source record is usable.",
          "Bản ghi 004 đang đi nên được nhận dù thiếu số giờ. Bản ghi 000 có số đo bằng 0 và vẫn hợp lệ. Nếu muốn tính giao đúng hẹn, ứng dụng còn cần thời gian cam kết và trạng thái đã giao. Bước nạp chỉ xác định bản ghi nguồn có dùng được không.",
        )[lang],
        practice: [
          b(
            "In a copy, change record 010 from DELIVERED to IN_TRANSIT, keeping hours=NA. Then append a valid delivery line with a trailing note. Run both changes. What moves between groups and what stays outside the format?",
            "Trong bản sao, đổi đơn 010 từ DELIVERED sang IN_TRANSIT, giữ hours=NA. Sau đó thêm một dòng giao hợp lệ nhưng viết thêm ghi chú ở cuối dòng. Chạy lại. Điều gì chuyển nhóm và điều gì vẫn không đúng mẫu?",
          ),
          b(
            "Record 010 moves from missing_delivery_hours to accepted. The new line with trailing text increases not_a_scan because the pattern validates the entire line. The total now equals eleven.",
            "Bản ghi 010 chuyển từ missing_delivery_hours sang accepted. Dòng mới có chữ ở cuối làm tăng not_a_scan vì mẫu kiểm tra cả dòng. Tổng số dòng lúc này bằng mười một.",
          ),
        ],
        further: b(
          "Source: [Reading text with Spark](https://spark.apache.org/docs/3.5.10/sql-data-sources-text.html). Compare its one-column input with an explicitly typed JSON read.",
          "Source (tiếng Anh): [Đọc văn bản với Spark](https://spark.apache.org/docs/3.5.10/sql-data-sources-text.html). So đầu vào một cột với cách đọc JSON có khai báo kiểu.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why is a clock-error token separated from an accepted in-transit record with NA?",
    "Vì sao cần tách trường hợp clock-error khỏi bản ghi đang đi có NA được nhận?",
  ),
  [
    b(
      "The first fails the agreed text format; the second represents an allowed missing value.",
      "Trường hợp đầu sai mẫu văn bản; trường hợp sau là giá trị thiếu được phép.",
    ),
    b(
      "Both prove the shipment arrived late.",
      "Cả hai chứng minh đơn giao trễ.",
    ),
    b(
      "Both represent zero hours and should be averaged.",
      "Cả hai là số 0 giờ và nên tính vào trung bình.",
    ),
  ],
  { correct: 0, minutes: 31 },
);
