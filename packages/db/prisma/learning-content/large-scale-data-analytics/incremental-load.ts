import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const incrementalCode = `from contextlib import closing
import hashlib
import json
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory

def read_events(raw):
    rows = []
    for line in raw.decode("utf-8").splitlines():
        event = json.loads(line)
        if not isinstance(event, dict) or set(event) != {
            "event_id", "shipment_id", "hub", "minutes"
        }:
            raise ValueError("invalid event shape")
        key = event["event_id"]
        values = (event["shipment_id"], event["hub"], event["minutes"])
        if not all(isinstance(value, str) and value for value in (key, *values[:2])):
            raise ValueError("missing identifier")
        if values[2] is not None and (type(values[2]) is not int or values[2] < 0):
            raise ValueError("invalid minutes")
        rows.append((key, values))
    return rows

def load_batch(db, batch_id, raw):
    fingerprint = hashlib.sha256(raw).hexdigest()
    with db:
        db.execute("BEGIN IMMEDIATE")
        loaded = db.execute("SELECT fingerprint FROM loads WHERE batch_id = ?", (batch_id,)).fetchone()
        if loaded:
            if loaded[0] != fingerprint:
                raise ValueError("batch ID reused with changed content")
            return "skip"

        events = read_events(raw)
        db.execute("INSERT INTO loads VALUES (?, ?)", (batch_id, fingerprint))
        inserted = repeated = 0
        for key, payload in events:
            existing = db.execute(
                "SELECT shipment_id, hub, minutes FROM events WHERE event_id = ?", (key,)
            ).fetchone()
            if existing is None:
                db.execute("INSERT INTO events VALUES (?, ?, ?, ?)", (key, *payload))
                inserted += 1
            elif existing == payload:
                repeated += 1
            else:
                raise ValueError(f"conflicting event: {key}")
        return f"inserted:{inserted},replay:{repeated}"

shift_one = Path("staged-shift-one.jsonl").read_bytes()
shift_two = Path("staged-shift-two.jsonl").read_bytes()
interrupted = (
    b'{"event_id":"009","shipment_id":"0099","hub":"SOUTH","minutes":7}\\n'
    b'{"event_id":"004","shipment_id":"0044","hub":"NORTH","minutes":99}\\n'
)
with TemporaryDirectory() as folder:
    database = Path(folder, "audit.sqlite")
    with closing(sqlite3.connect(database, isolation_level=None)) as db:
        db.executescript("""
            CREATE TABLE loads(batch_id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL);
            CREATE TABLE events(
                event_id TEXT PRIMARY KEY, shipment_id TEXT NOT NULL,
                hub TEXT NOT NULL, minutes INTEGER
            );
        """)
        print("shift-one:" + load_batch(db, "shift-one", shift_one))
    with closing(sqlite3.connect(database, isolation_level=None)) as db:
        print("shift-one retry:" + load_batch(db, "shift-one", shift_one))
        print("shift-two:" + load_batch(db, "shift-two", shift_two))
        try:
            load_batch(db, "shift-three", interrupted)
        except ValueError as error:
            print(f"shift-three:{error}")
        committed = db.execute("SELECT COUNT(*) FROM loads").fetchone()[0]
        ids = db.execute("SELECT event_id FROM events ORDER BY event_id").fetchall()
        print(f"committed_batches:{committed}")
        print("event_ids:" + ",".join(key for (key,) in ids))`;

export const incrementalOutput = [
  "shift-one:inserted:3,replay:0",
  "shift-one retry:skip",
  "shift-two:inserted:2,replay:1",
  "shift-three:conflicting event: 004",
  "committed_batches:2",
  "event_ids:001,002,003,004,005",
].join("\n");

export const readingIncremental = note(
  "commit-batch-and-ledger-together",
  b(
    "Publish a repeatable batch without partial results",
    "Nạp lại lô mà không ghi dang dở",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Dispatch receives a daily file twice and then a third delivery that fails after a few records. A within-batch deduplication is not enough across process restarts. Track the batch identifier and file fingerprint persistently. At the same time, track the event key so an overlap between two different files does not duplicate an accepted event.",
          "Nhóm điều phối nhận một tệp hai lần, rồi một lô khác bị lỗi sau khi đã ghi vài dòng. Xóa trùng trong một lần chạy không đủ khi chương trình khởi động lại. Cần lưu bền mã lô và dấu vân tay của tệp, đồng thời giữ khóa sự kiện để hai tệp khác nhau có phần trùng không làm đếm lặp.",
        )[lang],
        method: b(
          `Put [staged-shift-one.jsonl](${courseFiles}/staged-shift-one.jsonl) and [staged-shift-two.jsonl](${courseFiles}/staged-shift-two.jsonl) together and run this example with Python 3.12. It uses standard-library SQLite, not Spark. A line contains event ID, shipment ID, hub, and non-negative whole minutes or null; each file is already normalized. Use one transaction for the ledger entry and the event writes. A batch replay with the same bytes is skipped; reusing its ID with different bytes is refused. Across distinct batches, an existing event is a harmless retry only when all payload values agree.`,
          `Đặt [staged-shift-one.jsonl](${courseFiles}/staged-shift-one.jsonl) và [staged-shift-two.jsonl](${courseFiles}/staged-shift-two.jsonl) cùng thư mục rồi chạy ví dụ bằng Python 3.12. Bài dùng SQLite có sẵn, không cần Spark. Mỗi dòng chứa mã sự kiện, mã vận đơn, điểm và số phút nguyên không âm hoặc null; tệp đã được chuẩn hóa trước. Ghi sổ lô và ghi sự kiện trong cùng một giao dịch. Gửi lại cùng mã và đúng từng byte thì bỏ qua; dùng lại mã với nội dung khác thì từ chối. Giữa hai lô khác nhau, sự kiện cũ chỉ là bản gửi lặp vô hại khi mọi giá trị nội dung đều khớp.`,
        )[lang],
        worked: [
          b(
            "The first connection writes three events, then closes. The second connection sees the previous ledger entry, so a retry does not create rows. The second shift contains event 003 again and two new IDs. In the third shift, 009 is inserted before 004 is discovered to conflict. The exception rolls back both that early insert and the ledger entry; the final report has five IDs and two committed batches.",
            "Kết nối đầu ghi ba sự kiện rồi đóng. Kết nối sau vẫn thấy sổ lô cũ nên bản gửi lại không tạo dòng mới. Ca thứ hai chứa lại sự kiện 003 cùng hai mã mới. Trong ca thứ ba, mã 009 được ghi trước khi phát hiện 004 mâu thuẫn. Ngoại lệ hoàn tác cả dòng đã ghi lẫn mục sổ lô, nên bảng cuối có năm mã và hai lô đã cam kết.",
          )[lang],
          pythonFence(incrementalCode),
          outputFence(incrementalOutput),
        ].join("\n\n"),
        variationHeading: b(
          "An exact file replay is different from a corrected delivery",
          "Gửi lại tệp y nguyên khác với gửi bản đã sửa",
        ),
        variation: b(
          "Reordering rows or adding a newline changes the fingerprint even when the payloads are the same. Refusing a reused batch ID is an explicit source contract, not an inference that every event changed. To accept legitimate event corrections, define a new revision rule; this demonstration never overwrites an existing payload. In production, use atomic guarantees of the actual storage engine. A SQLite transaction does not automatically protect files written to a separate object store.",
          "Đổi thứ tự dòng hay thêm dấu xuống dòng làm đổi dấu vân tay dù nội dung từng sự kiện vẫn như cũ. Từ chối mã lô bị dùng lại là quy ước với nguồn, không phải kết luận mọi sự kiện đã đổi. Muốn nhận bản sửa hợp lệ phải định nghĩa quy tắc phiên bản mới; bài này không ghi đè nội dung cũ. Khi chạy thật, dùng cơ chế giao dịch của kho đang dùng. Giao dịch SQLite không tự bảo vệ tệp ghi ở kho đối tượng riêng.",
        )[lang],
        practice: [
          b(
            "Change the third batch's event 004 from 99 to 62 minutes, leaving event 009 first. Predict both final counts, rerun, then add the first file under its original ID with one trailing blank line. Is that an exact replay?",
            "Đổi sự kiện 004 của lô ba từ 99 thành 62 phút, vẫn để 009 đứng đầu. Dự đoán hai số đếm cuối rồi chạy lại. Sau đó gửi tệp đầu với mã cũ nhưng thêm một dòng trống cuối. Đó có phải bản gửi lại y nguyên không?",
          ),
          b(
            "The third batch commits one new event and one event replay. The final state is three batches and six IDs. The added newline changes the fingerprint, so the old batch ID is refused even though an independent event comparison could still find the same payloads.",
            "Lô ba cam kết một sự kiện mới và một bản gửi lặp. Kết quả là ba lô và sáu mã. Dòng xuống hàng làm đổi dấu vân tay, nên mã lô cũ bị từ chối dù đối chiếu riêng từng sự kiện vẫn có thể thấy nội dung giống nhau.",
          ),
        ],
        further: b(
          "Source: [SQLite transactions](https://www.sqlite.org/lang_transaction.html). Review when a write transaction begins and what is visible after a rollback.",
          "Source (tiếng Anh): [Giao dịch SQLite](https://www.sqlite.org/lang_transaction.html). Xem khi nào bắt đầu giao dịch ghi và những gì còn lại sau khi hoàn tác.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "After a late conflict rolls back a batch, what should the next connection observe?",
    "Sau khi lỗi mâu thuẫn ở cuối làm hoàn tác lô, kết nối kế tiếp phải thấy gì?",
  ),
  [
    b(
      "Neither the new event writes nor the ledger entry for that batch.",
      "Không thấy dòng sự kiện mới lẫn mục sổ của lô đó.",
    ),
    b(
      "Only the new events, with no ledger entry.",
      "Chỉ thấy sự kiện mới, không có mục sổ lô.",
    ),
    b(
      "Only the ledger entry declaring the unfinished batch complete.",
      "Chỉ thấy mục sổ ghi lô chưa xong là đã hoàn tất.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
