import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const allocationCode = `from pyspark.sql import SparkSession, Window, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Resolve allocation revisions at cutoff")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")

def current_at(deliveries, cutoff):
    visible = deliveries.where(F.col("received") <= cutoff)
    payloads = visible.select("booking", "rev", "operation", "bays").distinct()
    collisions = payloads.groupBy("booking", "rev").count().where("count > 1")
    if collisions.limit(1).count():
        raise ValueError("conflicting revision at cutoff")

    by_booking = Window.partitionBy("booking").orderBy(F.desc("rev"))
    return (payloads.withColumn("rank", F.row_number().over(by_booking))
            .where("rank = 1").drop("rank"))

def show(label, latest):
    print(label)
    for row in latest.orderBy("booking").collect():
        bays = row.bays if row.bays is not None else "NA"
        print(f"{row.booking}:r{row.rev},{row.operation},{bays}")

try:
    schema = "booking STRING, rev INT, received INT, operation STRING, bays INT"
    source = spark.createDataFrame([
        ("001", 3, 12, "cancel", None), ("001", 2, 20, "set", 3),
        ("002", 2, 18, "set", 0), ("001", 1, 5, "set", 5),
        ("003", 1, 16, "set", None), ("002", 1, 4, "set", 2),
        ("002", 2, 22, "set", 0), ("004", 1, 25, "set", 1),
    ], schema)
    show("cutoff=10", current_at(source, 10))
    latest = current_at(source, 22)
    show("cutoff=22", latest)
    active = latest.where("operation = 'set'")
    print("active:" + ",".join(row.booking for row in active.orderBy("booking").collect()))

    raw_retry = spark.createDataFrame([("001", 1, 21, "set", 5)], schema)
    replayed = current_at(source.unionByName(raw_retry).repartition(3), 22)
    # Only this small fixture is safe to collect for a full comparison.
    assert latest.orderBy("booking").collect() == replayed.orderBy("booking").collect()
    print("replay_check:pass")
finally:
    spark.stop()`;

export const allocationOutput = `cutoff=10
001:r1,set,5
002:r1,set,2
cutoff=22
001:r3,cancel,NA
002:r2,set,0
003:r1,set,NA
active:002,003
replay_check:pass`;

export const readingAllocationRevisions = note(
  "resolve-allocation-revisions-at-a-cutoff",
  b(
    "Apply out-of-order corrections without restoring cancelled bookings",
    "Áp dụng bản sửa đến sai thứ tự mà không khôi phục lịch đã hủy",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A loading team reserves doors under booking IDs. The source sends whole replacement records: a set revision replaces the entire previous allocation, and a cancel revision removes it from the active list. A later receipt is not necessarily a later revision. In this feed the producer assigns increasing revision numbers for each booking, and a higher set revision can explicitly reopen it. A set with null bays is active with an unknown count, not a cancellation or a zero.",
          "Nhóm bốc xếp đặt cửa theo mã lịch. Nguồn gửi cả bản ghi thay thế: bản set thay toàn bộ nội dung đã đặt trước đó, còn bản cancel đưa lịch ra khỏi danh sách đang dùng. Bản đến sau chưa chắc là bản sửa mới hơn. Hệ thống nguồn đánh số bản sửa tăng dần theo từng mã; bản set có số lớn hơn có thể chủ động mở lại lịch. Bản set thiếu số cửa vẫn còn hiệu lực, khác với lịch hủy hoặc lịch có 0 cửa.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "The embedded rows are already typed and domain-validated: each booking is a nonempty string, revisions are positive integers, received is a whole minute, and bays is nonnegative or null. Cancel rows always have null bays. First keep only records received by the cutoff, including the cutoff minute. Then remove duplicate payloads for the same booking and revision, ignoring receipt time. Two distinct payloads for one visible revision are a conflict even if a higher revision exists. Once no ties remain, use row_number ordered by revision, and filter cancellations only after selecting the winner.",
            "Dữ liệu có sẵn đã đúng kiểu và đã được kiểm tra: mã là chuỗi không rỗng, số bản sửa là số nguyên dương, thời điểm nhận tính bằng phút nguyên, số cửa không âm hoặc được để trống. Dòng hủy luôn để trống số cửa. Trước tiên chỉ giữ những dòng nhận được đến hết phút chốt. Sau đó gộp những dòng cùng mã và cùng số bản sửa nếu nội dung giống nhau, không xét thời điểm nhận. Nếu một bản sửa đã nhận có hai nội dung khác nhau thì vẫn là xung đột, kể cả khi có bản sửa mang số lớn hơn. Khi không còn các bản sửa bằng số, dùng row_number sắp theo số bản sửa; chỉ lọc lịch hủy sau khi đã chọn bản có hiệu lực.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "At minute 10, booking 001 still reserves five doors; its cancellation has not arrived. At minute 22 the cancellation (revision 3) wins, even though revision 2 arrived later. The repeated zero allocation for 002 is still just one booking, and 003 remains active with an unknown count. Booking 004 is outside the cutoff. The replay check sends an old payload again at a different minute and compares the complete resolved rows, not just the active count.",
            "Ở phút 10, lịch 001 vẫn đặt năm cửa vì chưa nhận được bản hủy. Đến phút 22, bản hủy số 3 có hiệu lực dù bản số 2 đến sau. Lịch 002 có số cửa bằng 0 được gửi lại, nhưng vẫn chỉ là một lịch; lịch 003 còn hiệu lực dù thiếu số cửa. Lịch 004 đến sau mốc chốt. Bước kiểm tra gửi lại nội dung của một bản cũ ở phút khác rồi so toàn bộ kết quả, không chỉ so số lịch còn hiệu lực.",
          )[lang],
          pythonFence(allocationCode),
          outputFence(allocationOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Cancellation belongs in the resolved history",
          "Giữ trạng thái hủy trong kết quả đối chiếu",
        ),
        variation: b(
          "If you filter cancellations from the input before ranking, revision 2 of booking 001 wins incorrectly. Keep the cancellation state when persisting the resolved result or retain the complete revision history. Otherwise a retry of an older set can recreate the booking. The rule here only applies to full replacement messages; field-level patches need to be combined in revision order under their own rules.",
          "Nếu bỏ các dòng hủy trước khi xếp hạng, lịch 001 sẽ bị áp dụng sai theo bản số 2. Khi lưu kết quả đã xử lý, hãy giữ trạng thái hủy hoặc giữ đủ lịch sử sửa đổi. Nếu không, một bản set cũ gửi lại có thể làm lịch xuất hiện lần nữa. Quy tắc bài này chỉ dùng cho bản ghi thay toàn bộ nội dung; nếu mỗi lần gửi chỉ sửa vài trường, phải ghép các thay đổi theo thứ tự với quy tắc riêng.",
        )[lang],
        practice: [
          b(
            "Append a conflicting record for 002: revision 2, received at minute 23, operation set, with one bay. Run with the original cutoff of 22, then change the reported cutoff and replay check to 23.",
            "Thêm một dòng mâu thuẫn cho 002: bản sửa số 2, nhận ở phút 23, thao tác set, số cửa bằng 1. Chạy với mốc 22, rồi đổi mốc báo cáo và mốc kiểm tra gửi lại thành 23.",
          ),
          b(
            "The cutoff at 22 does not see the new record and still reports zero. The cutoff at 23 sees two different payloads for revision 2 and stops rather than choosing whichever arrived last.",
            "Ở mốc 22 chưa thấy dòng mới nên kết quả vẫn là 0 cửa. Ở mốc 23 đã thấy hai nội dung khác nhau cho bản số 2, chương trình dừng thay vì lấy dòng đến sau.",
          ),
        ],
        further: b(
          "Read [PySpark row_number](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.row_number.html). Explain why verifying one payload per revision before ranking is necessary even when rank 1 is unique in the output.",
          "Xem [row_number của PySpark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.row_number.html) (tiếng Anh). Giải thích vì sao phải kiểm tra mỗi số bản sửa chỉ có một nội dung trước khi xếp hạng, dù kết quả chỉ lấy hạng 1.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Revision 6 cancels a booking. Revision 5 arrives later. Both are visible at the cutoff. Which revision defines the booking?",
    "Bản số 6 hủy lịch. Bản số 5 đến sau. Cả hai đều nhận trước mốc chốt. Bản nào quyết định trạng thái lịch?",
  ),
  [
    b("Revision 6. The booking is cancelled.", "Bản số 6. Lịch đã hủy."),
    b("Revision 5, because it arrived later.", "Bản số 5, vì đến sau."),
    b(
      "Both. Count one active booking and one cancellation in the active list.",
      "Cả hai. Đưa cả lịch đặt còn hiệu lực lẫn dòng hủy vào danh sách đang dùng.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
