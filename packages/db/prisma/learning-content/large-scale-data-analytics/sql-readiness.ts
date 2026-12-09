import { bilingual } from "../economics-sessions";
import { independentPractice } from "../reading-structure";
import { b } from "./contract";
import { loadSqlite } from "./sql-coding";

const instructions = b(
  `## Try this before the Spark labs

The editor has two small tables. \`manifest\` contains every shipment; \`scans\` has at most one elapsed duration per ID, measured in hours. Write a query that keeps all shipments, then prints each hub, its total shipments and its measured shipments, ordered by hub. Zero hours is valid. Change only the query between the triple quotes. This optional check runs SQLite in the browser; do not install Spark for it.

| Shipment | Hub | Scan hours |
| --- | --- | ---: |
| 001 | EAST | 0 |
| 002 | EAST | No scan |
| 004 | EAST | 8 |
| 003 | WEST | No scan |

Your result should be \`EAST:3,2\` and \`WEST:1,0\`, one line each. If WEST disappears, check which table determines the rows. If WEST has one measurement, check which field you counted.`,
  `## Tự kiểm tra trước khi học Spark

Trình soạn thảo có hai bảng nhỏ. \`manifest\` chứa mọi vận đơn; \`scans\` có tối đa một số đo thời gian theo mã, tính bằng giờ. Viết truy vấn giữ mọi đơn rồi in mã điểm, tổng số đơn và số đơn có số đo, theo thứ tự mã điểm. Số 0 giờ là số đo hợp lệ. Chỉ sửa truy vấn trong cặp ba dấu nháy. Bài tự kiểm tra không bắt buộc này chạy SQLite ngay trên trình duyệt, không cần cài Spark.

| Mã vận đơn | Điểm | Thời gian quét (giờ) |
| --- | --- | ---: |
| 001 | EAST | 0 |
| 002 | EAST | Không có lượt quét |
| 004 | EAST | 8 |
| 003 | WEST | Không có lượt quét |

Kết quả gồm hai dòng \`EAST:3,2\` và \`WEST:1,0\`. Nếu mất WEST, hãy xem bảng nào quyết định các dòng được giữ. Nếu WEST bị đếm là có một số đo, hãy xem bạn đang đếm cột nào.`,
);
const body = bilingual((lang) =>
  [
    instructions[lang],
    independentPractice(
      [
        b(
          "Now add a scan for shipment 003 at 12 hours to the starter data. What should change when you rerun the same query?",
          "Thêm lượt quét cho mã 003 với thời gian 12 giờ vào dữ liệu có sẵn. Chạy lại cùng truy vấn thì kết quả nào đổi?",
        ),
        b(
          "Use a left join from manifest to scans on ID, group by hub, and use COUNT(*) and COUNT(scans.elapsed_hours) for the two counts. With the new scan, WEST changes to WEST:1,1. Its total does not increase because the dispatch already existed. EAST does not change.",
          "Nối trái từ manifest sang scans theo mã, nhóm theo điểm, rồi dùng COUNT(*) và COUNT(scans.elapsed_hours) cho hai số đếm. Thêm lượt quét thì WEST thành WEST:1,1. Tổng đơn không tăng vì đơn đã có trong danh sách, còn EAST không đổi.",
        ),
      ],
      lang,
    ),
  ].join("\n\n"),
);

export const readinessStarter = `${loadSqlite}

with sqlite3.connect(":memory:") as db:
    db.executescript("""
        CREATE TABLE manifest(id TEXT PRIMARY KEY, hub TEXT NOT NULL);
        CREATE TABLE scans(id TEXT PRIMARY KEY, elapsed_hours INTEGER);
        INSERT INTO manifest VALUES ('001','EAST'), ('002','EAST'), ('004','EAST'), ('003','WEST');
        INSERT INTO scans VALUES ('001',0), ('004',8);
    """)
    query = """
        -- Replace this SELECT with your grouped report.
        SELECT hub, 0, 0 FROM manifest WHERE 1 = 0
    """
    for hub, total, measured in db.execute(query):
        print(f"{hub}:{total},{measured}")`;

export const sqlReadiness = {
  key: "sql-readiness",
  type: "LESSON_EXPLORATION" as const,
  title: "SQL readiness: keep unmatched shipments",
  titleVi: "Tự kiểm tra SQL: giữ vận đơn không khớp",
  content: body[0],
  contentVi: body[1],
  estimatedMinutes: 12,
  codingLanguage: "python" as const,
  initialCode: readinessStarter,
};
