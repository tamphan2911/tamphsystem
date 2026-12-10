import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const observationCode = `import sqlite3

with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE manifest(id TEXT PRIMARY KEY, hub TEXT, depart INT)")
    db.execute("""CREATE TABLE confirmations(id TEXT PRIMARY KEY, finish INT, received INT,
                CHECK (finish <= received))""")
    db.executemany("INSERT INTO manifest VALUES(?, ?, ?)", [
        ("01", "N", 0), ("02", "N", 15), ("03", "N", 120),
        ("04", "S", 10), ("05", "S", 60), ("06", "S", 100), ("07", "S", 150),
    ])
    db.executemany("INSERT INTO confirmations VALUES(?, ?, ?)", [
        ("01", 20, 22), ("02", 55, 80), ("03", 150, 185),
        ("04", 40, 60), ("05", 130, 132), ("07", 165, 170),
    ])
    cutoff = 180
    horizons = (30, 60)
    largest = max(horizons)
    panel = db.execute("""
        WITH horizon(minutes) AS (VALUES (?), (?)),
             mature AS (SELECT * FROM manifest WHERE depart + ? <= ?),
             flags AS (
                 SELECT m.hub, h.minutes,
                        CASE WHEN c.finish BETWEEN m.depart AND m.depart + h.minutes
                                   AND c.received <= ? THEN 1 ELSE 0 END AS known_done,
                        CASE WHEN c.finish BETWEEN m.depart AND m.depart + h.minutes
                                   AND c.received <= m.depart + h.minutes THEN 1 ELSE 0 END AS timely_log
                 FROM mature m CROSS JOIN horizon h LEFT JOIN confirmations c ON c.id = m.id
             )
        SELECT hub, minutes, COUNT(*), SUM(known_done), SUM(known_done - timely_log)
        FROM flags GROUP BY hub, minutes ORDER BY hub, minutes
    """, (*horizons, largest, cutoff, cutoff))
    for hub, minutes, total, known, late_log in panel:
        print(f"{hub},{minutes}:known={known}/{total},late_log={late_log},unconfirmed={total-known}")
    excluded = db.execute("SELECT COUNT(*) FROM manifest WHERE depart + ? > ?", (largest, cutoff)).fetchone()[0]
    print(f"not_observed_long_enough:{excluded}")`;

export const observationOutput = `N,30:known=1/3,late_log=0,unconfirmed=2
N,60:known=2/3,late_log=1,unconfirmed=1
S,30:known=1/3,late_log=1,unconfirmed=2
S,60:known=1/3,late_log=0,unconfirmed=2
not_observed_long_enough:1`;

export const readingObservationWindow = note(
  "compare-confirmations-at-fixed-shipment-ages",
  b(
    "Compare shipment confirmations at the same ages",
    "So xác nhận giao hàng sau cùng khoảng thời gian theo dõi",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A shipment leaving shortly before a daily export has had less time to finish and less time to submit a confirmation. Compare 30- and 60-minute results only for shipments that could have been observed for both horizons. Keep the time the delivery finished separate from the time the log became available. Here both timestamps are whole minutes on one shared clock; the data have at most one confirmation per shipment.",
          "Đơn xuất phát ngay trước lúc chốt tệp có ít thời gian giao hàng và ít thời gian gửi xác nhận hơn. Khi so mốc 30 và 60 phút, chỉ dùng các đơn đã có thể theo dõi đủ cả hai mốc. Tách thời điểm giao xong khỏi thời điểm hệ thống nhận được bản ghi. Trong ví dụ, cả hai đều là phút nguyên trên cùng một đồng hồ; mỗi đơn có tối đa một bản xác nhận.",
        )[lang],
        method: b(
          "Run with built-in SQLite in Python 3.12. Fix the export cutoff at minute 180. Define one mature cohort using the longest horizon, so every included shipment has departure + 60 <= 180. At each horizon, count confirmed completions that finished from departure through the horizon and whose record arrived by the export. Among them flag those whose confirmation arrived after the individual shipment's horizon. These flags describe a retrospective reconstruction and the information available at each deadline; they do not assume an unconfirmed shipment was still in transit.",
          "Chạy với SQLite có sẵn trong Python 3.12. Chốt tệp ở phút 180. Dùng mốc theo dõi dài nhất để chọn một nhóm cố định: phút xuất phát cộng 60 không được vượt 180. Ở mỗi mốc, đếm đơn giao xong từ lúc xuất phát đến hết mốc và có xác nhận trước hoặc đúng lúc chốt tệp. Trong số đó, đánh dấu đơn có xác nhận đến sau mốc riêng của nó. Hai số đếm cho biết kết quả dựng lại sau khi chốt và thông tin có ngay tại hạn; đơn chưa xác nhận không mặc nhiên là còn đang giao.",
        )[lang],
        worked: [
          b(
            "Shipment 04 leaves at 10 and finishes at 40, exactly at age 30, so it counts for the 30-minute result reconstructed at export. Its record arrives at 60, making it late for the 30-minute check but not the 60-minute check. Shipment 03's confirmation arrives after the export, so it is unconfirmed at both ages. Shipment 07 is omitted from both denominators even though it already finished, because its 60-minute observation period has not ended.",
            "Đơn 04 xuất phát ở phút 10, giao xong ở phút 40, đúng mốc 30 phút, nên được tính khi dựng lại kết quả sau khi chốt. Bản ghi đến phút 60: trễ đối với lần kiểm tra 30 phút nhưng không trễ ở lần 60 phút. Xác nhận của đơn 03 đến sau khi chốt tệp nên chưa xác nhận ở cả hai mốc. Đơn 07 không nằm trong mẫu số nào dù đã giao xong, vì chưa hết 60 phút theo dõi.",
          )[lang],
          pythonFence(observationCode),
          outputFence(observationOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Keep reporting delay and missing delivery evidence separate",
          "Tách trễ ghi nhận khỏi thiếu bằng chứng giao hàng",
        ),
        variation: b(
          "A late record accounts for some apparent missingness at an earlier check. It cannot explain all unconfirmed shipments: some may have finished late, some may not have finished, and some may have missing confirmation data. If a source independently confirms an order was still in transit through a known time, its eventual completion time is right-censored there. A missing scan alone is not such evidence.",
          "Bản ghi đến trễ giải thích được một phần số đơn thiếu xác nhận ở lần kiểm tra sớm. Nó không giải thích được mọi đơn chưa xác nhận: có thể giao muộn, chưa giao xong hoặc thiếu dữ liệu xác nhận. Nếu nguồn độc lập cho biết đơn còn đang giao đến một thời điểm cụ thể, thời gian giao xong bị kiểm duyệt phải tại mốc đó, tức chỉ biết nó nằm sau mốc. Chỉ thiếu lượt quét thì chưa đủ để kết luận như vậy.",
        )[lang],
        practice: [
          b(
            "Move the export cutoff to minute 190. Rerun and explain how both N rows change while the cohort stays fixed in this fixture.",
            "Dời mốc chốt tệp đến phút 190 rồi chạy lại. Giải thích hai dòng của N thay đổi thế nào trong khi danh sách đơn vẫn giữ nguyên ở ví dụ này.",
          ),
          b(
            "N becomes known 2/3 at 30 minutes and 3/3 at 60. Its late-log counts become one and two. Shipment 03's record is now visible, but 07 is still too recent for the shared cohort.",
            "N có xác nhận 2/3 ở mốc 30 phút và 3/3 ở mốc 60 phút. Số bản ghi đến trễ lần lượt là một và hai. Đã thấy xác nhận của đơn 03, nhưng đơn 07 vẫn chưa đủ thời gian để vào nhóm chung.",
          ),
        ],
        further: b(
          "[Source](https://itl.nist.gov/div898/handbook/apr/section1/apr131.htm): NIST on right censoring at a known observation limit. Contrast that with a delivery whose state is never independently observed.",
          "[Source](https://itl.nist.gov/div898/handbook/apr/section1/apr131.htm): NIST giải thích kiểm duyệt phải tại mốc theo dõi đã biết (tiếng Anh). Phân biệt với đơn chưa từng được nguồn độc lập xác nhận trạng thái.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why exclude a very recent shipment from the 30-minute results even if it finished within 15 minutes?",
    "Vì sao loại một đơn vừa xuất phát khỏi kết quả 30 phút dù nó đã giao xong sau 15 phút?",
  ),
  [
    b(
      "The comparison holds the cohort fixed at shipments eligible for both horizons.",
      "Bài so sánh giữ nguyên nhóm đơn đủ thời gian theo dõi ở cả hai mốc.",
    ),
    b(
      "A completion inside 30 minutes never counts.",
      "Mọi đơn giao xong trong 30 phút đều không tính.",
    ),
    b(
      "A known completion must be replaced with an unknown to match other shipments.",
      "Phải đổi kết quả đã biết thành chưa biết cho giống các đơn khác.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
