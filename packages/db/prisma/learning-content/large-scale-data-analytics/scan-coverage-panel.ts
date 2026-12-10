import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const scanPanelCode = `import csv
import sqlite3
from pathlib import Path

def records(name):
    with Path(name).open(encoding="utf-8-sig", newline="") as source:
        yield from csv.reader(source)

with sqlite3.connect(":memory:") as db:
    db.execute("""CREATE TABLE manifest(
        shipment_id TEXT NOT NULL PRIMARY KEY CHECK (length(shipment_id) > 0),
        hub TEXT NOT NULL CHECK (length(hub) > 0), shift TEXT NOT NULL CHECK (shift IN ('day', 'night')))""")
    db.execute("""CREATE TABLE events(
        shipment_id TEXT NOT NULL CHECK (length(shipment_id) > 0),
        stage TEXT NOT NULL CHECK (stage IN ('start', 'end')))""")
    for filename, table in [("scan-audit-manifest.csv", "manifest"), ("scan-audit-events.csv", "events")]:
        rows = records(filename)
        next(rows)
        placeholders = "?, ?, ?" if table == "manifest" else "?, ?"
        db.executemany(f"INSERT INTO {table} VALUES ({placeholders})", rows)

    panel = db.execute("""
        WITH flags AS (
            SELECT shipment_id,
                   MAX(CASE WHEN stage = 'start' THEN 1 ELSE 0 END) AS has_start,
                   MAX(CASE WHEN stage = 'end' THEN 1 ELSE 0 END) AS has_end
            FROM events GROUP BY shipment_id
        ), cohort AS (
            SELECT m.hub, m.shift, COALESCE(f.has_start, 0) AS s, COALESCE(f.has_end, 0) AS e
            FROM manifest m LEFT JOIN flags f ON m.shipment_id = f.shipment_id
        )
        SELECT hub, shift, COUNT(*) AS total,
               SUM(CASE WHEN s = 1 AND e = 1 THEN 1 ELSE 0 END) AS both,
               SUM(CASE WHEN s = 1 AND e = 0 THEN 1 ELSE 0 END) AS start_only,
               SUM(CASE WHEN s = 0 AND e = 1 THEN 1 ELSE 0 END) AS end_only,
               SUM(CASE WHEN s = 0 AND e = 0 THEN 1 ELSE 0 END) AS neither
        FROM cohort GROUP BY hub, shift ORDER BY hub, shift
    """)
    for hub, shift, n, both, start_only, end_only, neither in panel:
        assert n == both + start_only + end_only + neither
        print(f"{hub},{shift}:{n},{both},{start_only},{end_only},{neither}")

    repeated = db.execute("""SELECT COUNT(*) - COUNT(DISTINCT stage) FROM events GROUP BY shipment_id""")
    print(f"repeat_flags:{sum(row[0] for row in repeated)}")
    orphaned = db.execute("""
        SELECT COUNT(DISTINCT e.shipment_id) FROM events e
        WHERE NOT EXISTS (SELECT 1 FROM manifest m WHERE m.shipment_id = e.shipment_id)
    """).fetchone()[0]
    print(f"orphan_ids:{orphaned}")`;

export const scanPanelOutput = `N,day:3,1,1,0,1
N,night:3,1,1,1,0
S,day:2,1,0,1,0
S,night:2,0,0,0,2
repeat_flags:1
orphan_ids:1`;

export const readingScanPanel = note(
  "locate-missing-scan-stages-before-comparing-rates",
  b(
    "Locate the missing scan stage before comparing performance",
    "Tìm lượt quét bị thiếu trước khi so hiệu quả giao hàng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The last report showed how many shipments had a measured duration. This audit asks which of the two scan stages is missing. The manifest is the denominator, one row per shipment. The event export can repeat the same stage, and a shipment can have no event at all. A missing stage in the export does not prove that the operation itself never happened.",
          "Báo cáo trước cho biết có bao nhiêu đơn đo được thời gian. Bài này tìm xem thiếu lượt quét ở đầu hay ở cuối. Mẫu số lấy từ danh sách điều phối, mỗi vận đơn một dòng. Tệp sự kiện có thể lặp cùng một lượt, và có đơn không xuất hiện lần nào. Thiếu lượt quét trong tệp chưa chứng minh rằng công việc ngoài thực tế không diễn ra.",
        )[lang],
        method: b(
          `Use local Python 3.12 with its built-in SQLite. Put [scan-audit-manifest.csv](${courseFiles}/scan-audit-manifest.csv) and [scan-audit-events.csv](${courseFiles}/scan-audit-events.csv) together in the working folder. Treat IDs as strings. First aggregate recognized event stages to two binary flags per ID, so a repeated end scan does not multiply shipments. Left join the flags to the manifest and count four exclusive states by hub and shift: both, start only, end only, or neither. Separately count extra records beyond one per ID and stage, and count distinct event IDs absent from the manifest.`,
          `Dùng Python 3.12 trên máy với SQLite có sẵn. Đặt [scan-audit-manifest.csv](${courseFiles}/scan-audit-manifest.csv) và [scan-audit-events.csv](${courseFiles}/scan-audit-events.csv) trong cùng thư mục làm việc. Giữ mã ở dạng chuỗi. Trước hết, gom các lượt quét thành hai cờ có hoặc không theo từng mã, để quét cuối lặp lại không làm tăng số đơn. Nối trái từ danh sách điều phối rồi đếm bốn nhóm không giao nhau theo điểm và ca: đủ hai lượt, chỉ có đầu, chỉ có cuối, hoặc không có lượt nào. Đếm riêng số lượt vượt quá một dòng cho mỗi cặp mã và loại quét, cùng số mã khác nhau có trong tệp quét nhưng không có trong danh sách điều phối.`,
        )[lang],
        worked: [
          b(
            "Read each line as total, both, start only, end only, and neither. N day and N night each show one complete pair in three orders. N day has a shipment with neither stage; N night has an end-only shipment instead. At S night, neither of its two shipments has any scan. An inner join would erase this entire group. Results only establish recorded stage presence, not usable durations: checking timestamps and their order is a separate gate.",
            "Đọc các số theo thứ tự: tổng đơn, đủ hai lượt, chỉ có đầu, chỉ có cuối và không có lượt nào. Ca ngày và ca đêm ở N đều có một đơn đủ hai lượt trong ba đơn. Ca ngày có một đơn không có lượt nào, còn ca đêm có một đơn chỉ có lượt cuối. Ca đêm ở S có hai đơn và cả hai đều không có lượt quét. Nối trong sẽ làm mất cả nhóm này. Kết quả chỉ xác nhận có bản ghi từng loại, chưa xác nhận tính được thời gian; cần kiểm tra thêm dấu thời gian và thứ tự.",
          )[lang],
          pythonFence(scanPanelCode),
          outputFence(scanPanelOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Choose a check that can distinguish explanations",
          "Chọn cách kiểm tra giúp phân biệt các nguyên nhân",
        ),
        variation: b(
          "A missing end stage can mean an unfinished delivery, a capture failure, or an incomplete export. Compare a fixed-age cohort against independent delivery confirmations and check whether an export cutoff explains the pattern. If both systems share the same missing feed, agreement is not independent verification. Treat the orphan IDs as a separate reconciliation issue; they are not additional manifest shipments.",
          "Thiếu lượt cuối có thể do đơn chưa giao xong, thiết bị không ghi nhận hoặc tệp xuất chưa đủ. Hãy lấy các đơn đã qua cùng một khoảng theo dõi, đối chiếu bằng chứng giao hàng từ nguồn độc lập và xem mốc chốt tệp có giải thích được mẫu thiếu hay không. Nếu cả hai hệ thống cùng lấy một nguồn đang thiếu, kết quả khớp không phải là xác minh độc lập. Các mã không có trong danh sách cần đối chiếu riêng, không cộng thành đơn mới.",
        )[lang],
        practice: [
          b(
            "Append 09,end to the events file and rerun. Before checking the output, predict which state changes for S night.",
            "Thêm dòng 09,end vào tệp sự kiện rồi chạy lại. Trước khi xem kết quả, dự đoán nhóm nào đổi ở ca đêm S.",
          ),
          b(
            "S night becomes 2,0,0,1,1. One shipment moves from neither to end only. There is still no complete pair; the manifest denominator remains two.",
            "Ca đêm S thành 2,0,0,1,1. Một đơn chuyển từ không có lượt nào sang chỉ có lượt cuối. Vẫn chưa có đơn đủ hai lượt; mẫu số vẫn là hai.",
          ),
        ],
        further: b(
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html): the left-join rule shared with Spark SQL. Find why manifest rows survive even when the event side is absent.",
          "[Source](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html): quy tắc nối trái cũng dùng trong Spark SQL (tiếng Anh). Xem vì sao dòng ở danh sách điều phối vẫn còn khi phía sự kiện không có dòng khớp.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which number distinguishes two groups that have the same complete-pair rate but different absent-start patterns?",
    "Hai nhóm có cùng tỷ lệ đủ hai lượt nhưng khác nhau về tình trạng thiếu lượt đầu. Cần xem số nào?",
  ),
  [
    b(
      "The counts of end-only and neither, each using the manifest denominator when expressed as a rate.",
      "Số đơn chỉ có lượt cuối và số đơn không có lượt nào; nếu tính tỷ lệ thì đều lấy mẫu số từ danh sách điều phối.",
    ),
    b(
      "The average duration of complete pairs alone.",
      "Chỉ xem thời gian trung bình của nhóm đủ hai lượt.",
    ),
    b(
      "The total number of raw event rows, including repeats.",
      "Tổng dòng sự kiện gốc, kể cả dòng lặp.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
