import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const quarantineReplayCode = `from contextlib import closing
import sqlite3

def approve(db, repair_id, event_id, minutes):
    if type(minutes) is not int or minutes < 0:
        raise ValueError("invalid corrected duration")
    with db:
        db.execute("BEGIN IMMEDIATE")
        prior = db.execute("SELECT event_id, minutes FROM repairs WHERE id=?", (repair_id,)).fetchone()
        if prior is not None:
            if prior == (event_id, minutes):
                return "unchanged"
            raise ValueError("repair ID reused")
        if db.execute("SELECT 1 FROM quarantine WHERE event_id=?", (event_id,)).fetchone() is None:
            raise ValueError("not quarantined")
        # A second repair for this event is not an overwrite in this workflow.
        if db.execute("SELECT 1 FROM repairs WHERE event_id=?", (event_id,)).fetchone():
            raise ValueError("event already resolved")
        db.execute("INSERT INTO repairs VALUES (?, ?, ?)", (repair_id, event_id, minutes))
        db.execute("INSERT INTO accepted VALUES (?, ?)", (event_id, minutes))
        return "accepted"

with closing(sqlite3.connect(":memory:", isolation_level=None)) as db:
    db.execute("PRAGMA foreign_keys=ON")
    db.executescript("""
        CREATE TABLE quarantine(event_id TEXT PRIMARY KEY, reason TEXT NOT NULL);
        CREATE TABLE accepted(event_id TEXT PRIMARY KEY, minutes INTEGER NOT NULL CHECK(minutes >= 0));
        CREATE TABLE repairs(id TEXT PRIMARY KEY, event_id TEXT NOT NULL UNIQUE REFERENCES quarantine,
                             minutes INTEGER NOT NULL CHECK(minutes >= 0));
        INSERT INTO accepted VALUES ('001', 8);
        INSERT INTO quarantine VALUES ('1', 'wrong_unit'), ('003', 'bad_number'), ('001', 'conflict');
    """)
    cases = [("r1", "1", 0), ("r1", "1", 0), ("r1", "1", 2),
             ("r2", "001", 5), ("r3", "003", -1), ("r4", "1", 3)]
    for repair, event, minutes in cases:
        try:
            outcome = approve(db, repair, event, minutes)
        except (ValueError, sqlite3.IntegrityError) as error:
            outcome = "rejected:" + str(error)
        print(f"{repair},{event}:{outcome}")
    def view(sql):
        return ",".join(f"{event}={value}" for event, value in db.execute(sql))
    print("accepted:" + view("SELECT event_id, minutes FROM accepted ORDER BY event_id"))
    print("open:" + view("""
        SELECT q.event_id, q.reason FROM quarantine q LEFT JOIN repairs r USING(event_id)
        WHERE r.id IS NULL ORDER BY q.event_id
    """))
    print("repaired:" + view("SELECT event_id, id FROM repairs ORDER BY event_id"))
    print("original:" + view("SELECT event_id, reason FROM quarantine ORDER BY event_id"))`;

export const quarantineReplayOutput = `r1,1:accepted
r1,1:unchanged
r1,1:rejected:repair ID reused
r2,001:rejected:UNIQUE constraint failed: accepted.event_id
r3,003:rejected:invalid corrected duration
r4,1:rejected:event already resolved
accepted:001=8,1=0
open:001=conflict,003=bad_number
repaired:1=r1
original:001=conflict,003=bad_number,1=wrong_unit`;

export const readingQuarantineReplay = note(
  "replay-approved-repairs-with-audit-history",
  b(
    "Accept a repaired record once and keep its rejection history",
    "Nhận bản sửa một lần và giữ lịch sử bị loại",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A rejected event may later be repaired. Keep its original rejection and add an explicit repair record linked to the accepted event. Retry the repair safely without treating it as a new delivery. This workflow resolves a quarantine, not an overwrite of an already accepted event.",
          "Sự kiện bị loại có thể được sửa sau đó. Giữ lý do loại gốc và thêm mục sửa liên kết với sự kiện được nhận. Chạy lại bản sửa an toàn mà không tính thành một lượt giao mới. Quy trình này xử lý sự kiện bị giữ lại, không ghi đè sự kiện đã nhận.",
        )[lang],
        method: b(
          "Run with Python 3.12 and SQLite; all rows are synthetic and embedded. Treat event IDs as strings and a corrected zero as a valid measurement. A repeated repair ID is a no-op only when its event ID and minutes match. Insert the repair record and accepted event in one transaction. The unresolved view reports quarantine rows with no accepted repair, not just events that lack a measurement.",
          "Chạy với Python 3.12 và SQLite; mọi dòng đều là dữ liệu mô phỏng có sẵn. Giữ mã sự kiện dạng chuỗi; giá trị sửa thành 0 vẫn là số đo thật. Nếu gửi lại mã sửa, chỉ bỏ qua khi cả mã sự kiện lẫn số phút đều khớp. Ghi mục sửa và sự kiện được nhận trong cùng giao dịch. Bảng chờ xử lý hiện dòng bị loại chưa có bản sửa được nhận, không chỉ những sự kiện chưa có số đo.",
        )[lang],
        worked: [
          pythonFence(quarantineReplayCode),
          outputFence(quarantineReplayOutput),
          b(
            "Repair r1 accepts event 1 at zero minutes; the identical retry adds nothing. Reusing r1 with a changed value is rejected. Repair r2 writes a repair row before colliding with the accepted event 001; the error rolls back the repair row, so its quarantine remains open. Event 1's original wrong_unit reason is still queryable after its successful repair.",
            "Bản sửa r1 nhận sự kiện 1 với số đo 0; gửi lại y nguyên không thêm gì. Dùng lại r1 với giá trị khác thì bị từ chối. Bản sửa r2 đã ghi mục sửa thì gặp mã 001 vốn đã được nhận; lỗi làm hoàn tác mục sửa nên sự kiện đó vẫn chờ xử lý. Sau khi sửa thành công, vẫn tra được lý do wrong_unit ban đầu của mã 1.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "If the business permits correcting accepted records, use a separate revision workflow with an expected previous revision rather than replacing this insert with an unconditional update. Approval and exact-repeat semantics are explicit decisions. If the two writes go to separate stores, a transaction here cannot make both durable.",
          "Nếu nghiệp vụ cho phép sửa bản ghi đã nhận, dùng quy trình phiên bản riêng có kiểm tra phiên bản trước dự kiến, không thay lệnh thêm bằng cập nhật vô điều kiện. Quyền duyệt và thế nào là gửi lặp phải được quy định rõ. Nếu hai lần ghi vào hai kho khác nhau, giao dịch SQLite này không bảo đảm cả hai cùng được lưu.",
        )[lang],
        practice: [
          b(
            "Change repair r3 from -1 to zero. Which view gains a record and which still shows the original bad number?",
            "Đổi bản sửa r3 từ -1 thành 0. Bảng nào có thêm dòng, và bảng nào vẫn thấy lỗi số ban đầu?",
          ),
          b(
            "003 is accepted and appears in repaired but disappears from open. Its original bad_number still appears in the original quarantine history.",
            "Mã 003 được nhận, xuất hiện trong repaired và rời open. Lý do bad_number vẫn còn trong lịch sử gốc original.",
          ),
        ],
        further: b(
          "Use [SQLite transactions](https://www.sqlite.org/lang_transaction.html) to trace the rollback after the uniqueness error.",
          "Dùng [giao dịch SQLite](https://www.sqlite.org/lang_transaction.html) để theo dõi việc hoàn tác sau lỗi trùng khóa.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What must remain after inserting the accepted event fails?",
    "Sau khi thêm sự kiện được nhận thất bại, điều gì phải còn?",
  ),
  [
    b(
      "The original quarantine remains unresolved; no repair record commits.",
      "Dòng loại ban đầu vẫn chưa xử lý; không mục sửa nào được cam kết.",
    ),
    b(
      "The repair record commits anyway and the quarantine closes.",
      "Mục sửa vẫn cam kết và dòng loại được đóng.",
    ),
    b(
      "The previously accepted event is deleted to make room.",
      "Sự kiện đã nhận trước bị xóa để nhường chỗ.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
