import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark, readShipments } from "./joins";

export const handoffCode = `import csv

${startSpark("Delivery variance handoff")}
try:
${readShipments}
    profile = shipments.agg(
        F.count("*").alias("rows"),
        F.countDistinct("shipment_id").alias("ids"),
        F.count("elapsed_hours").alias("measured"),
        F.sum(F.when(
            F.col("hub").isNull() | F.col("service").isNull()
            | F.col("promised_hours").isNull() | (F.col("promised_hours") <= 0)
            | (F.col("elapsed_hours") < 0),
            1,
        ).otherwise(0)).alias("invalid"),
    ).first()
    if profile.rows != profile.ids or profile.invalid:
        raise ValueError("unexpected shipment keys or values")
    print(f"input:{profile.rows},{profile.ids},{profile.measured}")

    with_gap = shipments.withColumn("gap_hours", F.col("elapsed_hours") - F.col("promised_hours"))
    summary = with_gap.groupBy("hub", "service").agg(
        F.count("*").alias("orders"),
        F.count("gap_hours").alias("measured"),
        F.sum(F.when(F.col("gap_hours") > 0, 1).otherwise(0)).alias("known_late"),
        F.sum("gap_hours").alias("measured_gap_hours"),
    )
    keys = ["hub", "service"]
    columns = [*keys, "orders", "measured", "known_late", "measured_gap_hours"]
    bounded = summary.select(*columns).orderBy(*keys).limit(101).collect()
    if len(bounded) > 100:
        raise ValueError("summary is too large for the local export")
    path = Path("service-summary.csv")
    with path.open("x", encoding="utf-8", newline="") as handle:
        writer = csv.writer(handle)
        writer.writerow(columns)
        writer.writerows(bounded)

    saved = read_csv(
        str(path),
        "hub STRING, service STRING, orders LONG, measured LONG, known_late LONG, measured_gap_hours LONG",
    ).select(*columns)
    if saved.exceptAll(summary.select(*columns)).limit(1).count() or (
        summary.select(*columns).exceptAll(saved).limit(1).count()
    ):
        raise ValueError("round trip does not preserve the summary")
    for row in saved.orderBy(*keys).collect():
        total_gap = row.measured_gap_hours if row.measured_gap_hours is not None else "NA"
        print(f"{row.hub},{row.service}:{row.orders},{row.measured},{row.known_late},{total_gap}")
finally:
    spark.stop()`;

export const handoffOutput = [
  "input:8,8,6",
  "NORTH,express:2,1,0,-2",
  "NORTH,standard:2,2,1,1",
  "SOUTH,express:2,2,1,6",
  "SOUTH,standard:2,1,0,-8",
].join("\n");

export const readingHandoff = note(
  "profile-transform-and-verify-export",
  b(
    "Check a service summary after exporting it",
    "Kiểm tra bảng tổng hợp theo dịch vụ sau khi xuất tệp",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Two teams agree to exchange a service summary rather than shipments. Before deriving a field or writing a file, verify the input grain and values. Then check the saved result with a fresh read. A CSV can load successfully but still lose time units, numeric types, or the distinction between a missing result and a real zero.",
          "Hai nhóm thống nhất trao đổi bảng tổng hợp theo dịch vụ thay vì gửi từng vận đơn. Trước khi tính trường mới hay xuất tệp, hãy kiểm tra mỗi dòng đại diện cho gì và dữ liệu có hợp lệ không. Sau đó đọc lại tệp để đối chiếu. CSV có thể đọc được nhưng vẫn mất thông tin về đơn vị, kiểu số hoặc sự khác nhau giữa giá trị thiếu và số 0 thật.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [shipments.csv](${courseFiles}/shipments.csv) in a clean working folder. The input profile checks total rows, distinct non-null shipment IDs, measured durations and basic domain rules. Then compute \`gap_hours = elapsed_hours - promised_hours\`: positive is late, negative is early and missing stays missing. Group by hub and service, and keep the number measured beside the sum. Use an explicit schema again when reading the saved file.`,
            `Đặt [shipments.csv](${courseFiles}/shipments.csv) vào thư mục làm việc mới. Kiểm tra tổng số dòng, số mã khác nhau không thiếu, số thời gian có số đo và các quy tắc cơ bản. Sau đó tính \`gap_hours = elapsed_hours - promised_hours\`: dương là trễ, âm là sớm, thiếu vẫn để thiếu. Nhóm theo điểm và dịch vụ, ghi số đơn có số đo bên cạnh tổng chênh lệch. Khi đọc lại tệp đã lưu, khai báo rõ kiểu dữ liệu.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "The input has eight unique shipments and six measured durations. Output columns after hub and service are all orders, measured, known late and the sum of measured gaps in hours. NORTH standard has gaps of +1 and 0, so one is confirmed late and the sum is +1. The sum is signed, not a count of late orders; a negative sum can coexist with a late order. This lab exports only a bounded table through Python and then reads it in Spark.",
            "Đầu vào có tám vận đơn không trùng và sáu thời gian có số đo. Sau cặp điểm và dịch vụ, kết quả ghi tổng đơn, số có số đo, số xác nhận trễ và tổng chênh lệch của nhóm có số đo, tính bằng giờ. NORTH standard có chênh lệch +1 và 0, nên có một đơn xác nhận trễ, tổng là +1. Tổng có dấu, không phải số đơn trễ; tổng âm vẫn có thể đi cùng một đơn trễ. Bài này chỉ xuất bảng nhỏ bằng Python rồi đọc lại bằng Spark.",
          )[lang],
          pythonFence(handoffCode),
          outputFence(handoffOutput),
        ].join("\n\n"),
        variationHeading: b(
          "No measurements is different from cancellation to zero",
          "Không có số đo khác với chênh lệch triệt tiêu về 0",
        ),
        variation: b(
          "For a group whose measured gaps are +4 and -4, the sum is zero and two durations are measured. An entirely unmeasured group has no sum and the CSV leaves that field blank. Re-reading with the expected schema preserves the distinction. The file is created only if it does not already exist. For a large production export, use a distributed writer and check its output without collecting the entire result on the driver.",
          "Nếu một nhóm có chênh lệch +4 và -4, tổng bằng 0 và có hai đơn có số đo. Nhóm không đo được đơn nào thì không có tổng; ô CSV để trống. Đọc lại với kiểu đã quy định giúp giữ đúng phân biệt này. Tệp chỉ được tạo nếu chưa tồn tại. Khi xuất dữ liệu lớn, dùng cơ chế ghi phân tán và đối chiếu mà không lấy toàn bộ kết quả về driver.",
        )[lang],
        practice: [
          b(
            "Use a fresh folder. Clear the 22-hour duration for shipment 001, whose promise is 24 hours. Check NORTH express and the exported CSV. How can the recipient tell that its gap is unknown rather than zero?",
            "Dùng thư mục mới. Xóa thời gian thực tế 22 giờ của đơn 001, có cam kết 24 giờ. Xem NORTH express và CSV đã xuất. Người nhận biết tổng chênh lệch không xác định chứ không phải 0 bằng cách nào?",
          ),
          b(
            "NORTH express has two orders, zero measured and zero confirmed late. Its gap field is blank in CSV and prints as NA when read. The prior sum of -2 does not become a measured zero.",
            "NORTH express vẫn có hai đơn, không đơn nào có số đo và không đơn nào xác nhận trễ. Trường tổng chênh lệch để trống trong CSV và in NA khi đọc lại. Tổng -2 trước đó không biến thành số đo 0.",
          ),
        ],
        further: b(
          "Source: [Spark CSV read and write options](https://spark.apache.org/docs/3.5.10/sql-data-sources-csv.html). Check how null values and headers are represented.",
          "Source (tiếng Anh): [Tùy chọn đọc và ghi CSV trong Spark](https://spark.apache.org/docs/3.5.10/sql-data-sources-csv.html). Xem cách biểu diễn giá trị thiếu và dòng tiêu đề.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A group has a blank gap sum and zero measured durations. What is the safe interpretation?",
    "Một nhóm để trống tổng chênh lệch và không có số đo. Nên hiểu thế nào?",
  ),
  [
    b(
      "There is no measured gap to add in that group.",
      "Không có chênh lệch nào đo được để cộng trong nhóm.",
    ),
    b(
      "The early and late gaps must cancel exactly.",
      "Các chênh lệch sớm và trễ chắc chắn triệt tiêu hết.",
    ),
    b(
      "Every shipment arrived at exactly its promise.",
      "Mọi đơn đều giao đúng bằng thời gian cam kết.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
