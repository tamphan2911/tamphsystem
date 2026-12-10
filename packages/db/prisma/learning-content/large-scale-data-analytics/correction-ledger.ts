import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const correctionLedgerCode = `from contextlib import closing
import sqlite3

SCHEMA = """
CREATE TABLE dispatch(id TEXT PRIMARY KEY, hub TEXT NOT NULL, promise INTEGER NOT NULL);
CREATE TABLE release(id TEXT PRIMARY KEY, seq INTEGER NOT NULL UNIQUE);
CREATE TABLE revision(
    id TEXT NOT NULL REFERENCES dispatch,
    rev INTEGER NOT NULL, seq INTEGER NOT NULL REFERENCES release(seq),
    minutes INTEGER CHECK(minutes >= 0),
    PRIMARY KEY(id, rev)
);
"""

def apply(db, release, changes):
    with db:
        db.execute("BEGIN IMMEDIATE")
        seq = db.execute("SELECT COALESCE(MAX(seq), 0) + 1 FROM release").fetchone()[0]
        db.execute("INSERT INTO release VALUES (?, ?)", (release, seq))
        seen = set()
        for ident, expected, elapsed in changes:
            if ident in seen:
                raise ValueError("duplicate correction: " + ident)
            seen.add(ident)
            latest = db.execute(
                "SELECT COALESCE(MAX(rev), 0) FROM revision WHERE id = ?", (ident,)
            ).fetchone()[0]
            if latest != expected:
                raise ValueError(f"stale:{ident}:expected={expected},current={latest}")
            db.execute("INSERT INTO revision VALUES (?, ?, ?, ?)",
                       (ident, expected + 1, seq, elapsed))
        return seq

def report(db, cutoff):
    return db.execute("""
        WITH eligible AS (
            SELECT id, minutes, ROW_NUMBER() OVER (PARTITION BY id ORDER BY rev DESC) AS rn
            FROM revision WHERE seq <= ?
        )
        SELECT hub, COUNT(*), COUNT(minutes),
               SUM(CASE WHEN minutes <= promise THEN 1 ELSE 0 END)
        FROM dispatch LEFT JOIN eligible USING(id)
        WHERE eligible.rn = 1 OR eligible.rn IS NULL
        GROUP BY hub ORDER BY hub
    """, (cutoff,)).fetchall()

with closing(sqlite3.connect(":memory:", isolation_level=None)) as db:
    db.execute("PRAGMA foreign_keys=ON")
    db.executescript(SCHEMA)
    db.executemany("INSERT INTO dispatch VALUES (?, ?, ?)",
                   [("001", "NORTH", 6), ("1", "NORTH", 6), ("002", "SOUTH", 6)])
    first = apply(db, "initial", [("001", 0, 8), ("1", 0, 5)])
    next_seq = apply(db, "corrected", [("001", 1, 4), ("002", 0, 0)])
    try:
        apply(db, "bad", [("1", 1, None), ("001", 1, 7)])
    except ValueError as exc:
        print("rejected:" + str(exc))
    print("releases:" + ",".join(row[0] for row in db.execute("SELECT id FROM release ORDER BY seq")))
    for cutoff in (first, next_seq):
        for hub, total, measured, on_time in report(db, cutoff):
            print(f"asof{cutoff},{hub}:{total},{measured},{on_time}")
    print("001_history:" + ",".join(str(row[0]) for row in db.execute(
        "SELECT minutes FROM revision WHERE id = '001' ORDER BY rev")))`;

export const correctionLedgerOutput = `rejected:stale:001:expected=1,current=2
releases:initial,corrected
asof1,NORTH:2,2,1
asof1,SOUTH:1,0,0
asof2,NORTH:2,2,2
asof2,SOUTH:1,1,1
001_history:8,4`;

export const readingCorrectionLedger = note(
  "append-corrections-and-reconstruct-reports",
  b(
    "Correct a measurement without rewriting the old report",
    "Sửa số đo mà không viết lại báo cáo cũ",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "An approved replacement is not a replay. Keep immutable revisions and require each correction to name the previous revision it reviewed. A report published at an earlier release sequence must remain reproducible even after later corrections.",
          "Bản thay thế đã duyệt không phải bản gửi lặp. Giữ nguyên các phiên bản đã lưu và yêu cầu mỗi bản sửa ghi rõ phiên bản trước mà người sửa đã xem. Báo cáo ở mốc công bố cũ vẫn phải chạy lại được sau khi có bản sửa mới.",
        )[lang],
        method: b(
          "Run with Python 3.12 and its built-in SQLite. The synthetic manifest remains fixed. Revision 0 means no measurement record yet. A null in an explicit revision withdraws the measurement; zero minutes remains measured. Insert the release and its revisions in one write transaction. A batch may correct each dispatch at most once. For a historical report, filter out newer releases before ranking revisions. Start with the dispatch manifest so unmeasured hubs remain in the denominator.",
          "Chạy với Python 3.12 và SQLite có sẵn. Danh sách vận đơn mô phỏng giữ nguyên. Phiên bản 0 nghĩa là chưa có bản ghi đo. Null trong một phiên bản đã ghi có nghĩa thu hồi số đo; 0 phút vẫn là số đo. Ghi mục công bố và các phiên bản trong cùng giao dịch ghi. Mỗi lô được sửa một vận đơn tối đa một lần. Khi dựng báo cáo cũ, bỏ các mốc công bố mới hơn rồi mới xếp hạng phiên bản. Bắt đầu từ danh sách điều phối để mẫu số vẫn có các điểm chưa đo.",
        )[lang],
        worked: [
          pythonFence(correctionLedgerCode),
          outputFence(correctionLedgerOutput),
          b(
            "At release 1, NORTH has two measured dispatches and only one on time. At release 2, 001 is corrected from 8 to 4, and SOUTH gains a real zero-minute measurement. The rejected third release had already tried to withdraw a different shipment's measurement, but the stale expected revision causes the entire release to roll back. Both values for 001 remain in history.",
            "Ở mốc 1, NORTH có hai đơn có số đo và chỉ một đơn đúng hẹn. Ở mốc 2, mã 001 được sửa từ 8 còn 4 phút, còn SOUTH có số đo thật bằng 0 phút. Lô thứ ba đã thử thu hồi số đo của một đơn khác, nhưng phiên bản dự kiến của 001 bị cũ nên cả lô được hoàn tác. Lịch sử mã 001 vẫn giữ cả hai số đo.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "A monotonic release sequence describes when corrections became reportable, not when the deliveries occurred. In this simple ledger a duplicate release ID is rejected by its primary key; production can add the exact-replay fingerprint policy from the previous lab. Do not confuse that fingerprint with authority to change a revision.",
          "Số thứ tự công bố tăng dần cho biết từ lúc nào bản sửa có thể dùng để báo cáo, không phải lúc đơn được giao. Sổ đơn giản này từ chối mã công bố trùng nhờ khóa chính; sản phẩm thật có thể áp dụng thêm quy tắc so dấu vân tay cho bản gửi lại y nguyên từ bài trước. Dấu vân tay không đồng nghĩa với quyền sửa một phiên bản.",
        )[lang],
        practice: [
          b(
            "In the last batch, update the expected revision of 001 to 2, then also print cutoff 3. Explain the change in covered and on-time counts for NORTH compared with cutoff 2.",
            "Trong lô cuối, cập nhật phiên bản dự kiến của 001 thành 2 rồi in thêm mốc 3. Giải thích số có số đo và đúng hẹn của NORTH đổi thế nào so với mốc 2.",
          ),
          b(
            "At cutoff 3, shipment 1 has its measurement withdrawn and 001 has 7 minutes against a promise of 6. NORTH stays at two dispatches but has one measurement and no on-time dispatches. Cutoffs 1 and 2 still return their original numbers.",
            "Ở mốc 3, số đo của mã 1 bị thu hồi, còn mã 001 có 7 phút so với cam kết 6 phút. NORTH vẫn có hai đơn nhưng chỉ một đơn có số đo và không đơn nào đúng hẹn. Mốc 1 và 2 vẫn cho số cũ.",
          ),
        ],
        further: b(
          "See [SQLite window functions](https://www.sqlite.org/windowfunctions.html) for ROW_NUMBER and [SQLite transactions](https://www.sqlite.org/lang_transaction.html) for the commit boundary.",
          "Xem [hàm cửa sổ SQLite](https://www.sqlite.org/windowfunctions.html) để tra ROW_NUMBER và [giao dịch SQLite](https://www.sqlite.org/lang_transaction.html) để hiểu mốc cam kết.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why must the cutoff filter run before ranking the revisions?",
    "Vì sao phải giới hạn mốc công bố trước khi xếp hạng phiên bản?",
  ),
  [
    b(
      "A later revision must not hide the last version that was known at the cutoff.",
      "Bản sửa mới hơn không được che mất phiên bản cuối đã biết tại mốc đó.",
    ),
    b(
      "SQLite cannot join text IDs when using ROW_NUMBER.",
      "SQLite không nối được mã chuỗi khi dùng ROW_NUMBER.",
    ),
    b(
      "Filtering by cutoff changes the original promised duration.",
      "Lọc theo mốc làm đổi thời gian cam kết gốc.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
