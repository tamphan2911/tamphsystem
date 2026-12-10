import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const triangulationCode = `import sqlite3

with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE audit(id TEXT PRIMARY KEY, shift TEXT, export_seen INT, backup_seen INT, verified_end INT)")
    db.executemany("INSERT INTO audit VALUES (?, ?, ?, ?, ?)", [
        ("01", "day", 0, 1, 1), ("02", "day", 0, 0, 1), ("03", "day", 1, 1, 1),
        ("04", "night", 0, 0, 0), ("05", "night", 0, None, 1), ("06", "night", 0, 1, 0),
        ("07", "night", 0, 1, None), ("08", "night", 1, 0, 1), ("09", "night", 0, 0, 1),
    ])
    query = """
        WITH flags AS (
            SELECT id, shift, CASE
                WHEN verified_end IS NULL THEN 'verification_unknown'
                WHEN verified_end = 0 AND (backup_seen = 1 OR export_seen = 1) THEN 'timestamp_disagrees'
                WHEN verified_end = 0 THEN 'not_complete_at_deadline'
                WHEN export_seen = 1 THEN 'captured_in_export'
                WHEN backup_seen = 1 THEN 'captured_not_exported'
                WHEN backup_seen = 0 THEN 'no_record_in_either_feed'
                ELSE 'backup_unknown'
            END AS status FROM audit
        )
        SELECT shift, status, COUNT(*), GROUP_CONCAT(id, ',') FROM (
            SELECT * FROM flags ORDER BY id
        ) GROUP BY shift, status ORDER BY shift, status
    """
    for shift, status, count, ids in db.execute(query):
        print(f"{shift},{status}:{count}({ids})")`;

export const triangulationOutput = `day,captured_in_export:1(03)
day,captured_not_exported:1(01)
day,no_record_in_either_feed:1(02)
night,backup_unknown:1(05)
night,captured_in_export:1(08)
night,no_record_in_either_feed:1(09)
night,not_complete_at_deadline:1(04)
night,timestamp_disagrees:1(06)
night,verification_unknown:1(07)`;

export const readingIncidentTriangulation = note(
  "test-competing-scan-failure-explanations",
  b(
    "Check a missing scan against independent evidence",
    "Đối chiếu lượt quét bị thiếu với bằng chứng độc lập",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A missing final scan can reflect three different things: the shipment had not finished by the deadline, a record existed but was absent from the export, or the stage was not recorded in either available scan feed. Investigators compare each shipment to a backup device log and an independently verified delivery outcome. The audit counts evidence patterns, not proven root causes.",
          "Thiếu lượt quét cuối có thể do đơn chưa giao xong trước hạn, bản ghi đã có nhưng không nằm trong tệp xuất, hoặc không thấy bản ghi trong cả hai nguồn quét. Nhóm kiểm tra đối chiếu từng đơn với nhật ký dự phòng và kết quả giao hàng xác minh từ nguồn độc lập. Bảng đếm các kiểu bằng chứng, chưa xác nhận nguyên nhân gốc.",
        )[lang],
        method: b(
          "Run the embedded SQLite case with Python. The input has one row per shipment, and all sources refer to the same deadline. Export_seen and backup_seen describe a final-stage record at or before the deadline; zero means the source was inspected and none was found. A blank backup means unavailable. Verified_end is 1 for independently confirmed completion by the deadline, 0 for independently confirmed not complete by then, or null if unresolved. Apply the CASE in order, keeping unknown verification and conflicting evidence visible before assigning a tentative explanation.",
          "Chạy ví dụ SQLite có sẵn bằng Python. Mỗi đơn một dòng và mọi nguồn xét cùng một hạn. Export_seen và backup_seen cho biết có bản ghi lượt cuối trước hoặc đúng hạn không; 0 nghĩa là đã kiểm tra nguồn nhưng không thấy. Bản dự phòng null nghĩa là không xem được nguồn. Verified_end bằng 1 nếu nguồn độc lập xác nhận đã giao trước hoặc đúng hạn, 0 nếu xác nhận chưa xong lúc đó, và null nếu chưa rõ. Áp dụng CASE theo thứ tự, giữ riêng bằng chứng chưa rõ và mâu thuẫn trước khi xếp nhóm nguyên nhân có thể.",
        )[lang],
        worked: [
          b(
            "01 has an independently confirmed completion and a backup record, but no export row. That is evidence to inspect the export path. 02 is confirmed complete but neither feed contains a record; inspect capture and retention. 04 really had not finished at the deadline. 06 has a backup record that contradicts the independent outcome, so check the stage and time definitions instead of calling it a clean export failure. 05 does not have an available backup to check.",
            "Đơn 01 đã xác nhận giao xong và có bản ghi dự phòng, nhưng không có dòng trong tệp xuất. Đây là căn cứ để kiểm tra khâu xuất tệp. Đơn 02 đã giao xong nhưng cả hai nguồn không có dòng; cần kiểm tra khâu ghi và giữ dữ liệu. Đơn 04 thật sự chưa xong lúc hết hạn. Đơn 06 có bản dự phòng mâu thuẫn với kết quả độc lập, nên kiểm tra định nghĩa lượt quét và mốc giờ, không vội gọi là lỗi xuất tệp. Đơn 05 không có nguồn dự phòng để kiểm tra.",
          )[lang],
          pythonFence(triangulationCode),
          outputFence(triangulationOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Keep an alternative explanation open",
          "Giữ lại các cách giải thích khác",
        ),
        variation: b(
          "The backup and export may share a device or a staging feed. These two sources alone are not independent evidence of actual delivery. Before comparing shifts, match the cohort and deadline, check the quality of the independent register, and verify a sample of records in disputed states. This fixture is a follow-up sample; its state proportions need not describe the full fleet.",
          "Nhật ký dự phòng và tệp xuất có thể cùng lấy từ một thiết bị hoặc một bảng trung gian. Chỉ hai nguồn này chưa phải bằng chứng độc lập về việc giao hàng thực tế. Trước khi so ca, dùng cùng nhóm đơn và cùng hạn, kiểm tra chất lượng nguồn độc lập rồi xác minh một mẫu các trường hợp còn tranh chấp. Ví dụ là mẫu kiểm tra, nên tỷ lệ từng nhóm chưa chắc đại diện cho toàn hệ thống.",
        )[lang],
        practice: [
          b(
            "Suppose the backup for 05 is recovered and explicitly contains no end record. Replace its None with 0 and rerun. What moves and what does not?",
            "Giả sử đã tìm lại nhật ký dự phòng của 05 và xác định không có lượt cuối. Đổi None thành 0 rồi chạy lại. Chỉ tiêu nào thay đổi, chỉ tiêu nào giữ nguyên?",
          ),
          b(
            "05 moves from backup_unknown to no_record_in_either_feed. Its verified completion and manifest membership do not change; the night shift still has six audited shipments.",
            "Đơn 05 chuyển từ chưa xem được nguồn dự phòng sang không có dòng ở cả hai nguồn. Xác nhận giao xong và số đơn trong danh sách không đổi; ca đêm vẫn có sáu đơn được kiểm tra.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "The shipment was independently confirmed complete and a backup log has its end scan, but the export is blank. What does the evidence support?",
    "Nguồn độc lập xác nhận đơn đã giao xong, nhật ký dự phòng có lượt cuối nhưng tệp xuất thiếu dòng. Bằng chứng ủng hộ điều gì?",
  ),
  [
    b(
      "Check how a recorded event could have been omitted from the export.",
      "Kiểm tra vì sao một lượt đã ghi nhận lại vắng trong tệp xuất.",
    ),
    b(
      "Assume the shipment was unfinished at the deadline.",
      "Giả sử đơn chưa xong lúc hết hạn.",
    ),
    b(
      "Declare all scans from that shift invalid.",
      "Kết luận mọi lượt quét của ca đó đều sai.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
