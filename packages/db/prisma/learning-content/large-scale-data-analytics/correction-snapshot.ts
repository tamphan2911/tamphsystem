import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const correctionSnapshotCode = `from contextlib import closing
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory

def show(label, db):
    release = db.execute("SELECT MAX(seq) FROM releases").fetchone()[0]
    values = db.execute("SELECT id, minutes FROM current_readings ORDER BY id").fetchall()
    pairs = ",".join(f"{key}={value if value is not None else 'NA'}" for key, value in values)
    print(f"{label}:release={release};{pairs}")

with TemporaryDirectory() as directory:
    path = Path(directory) / "audit.sqlite"
    with closing(sqlite3.connect(path, isolation_level=None)) as writer, \\
         closing(sqlite3.connect(path, isolation_level=None)) as reader:
        mode = writer.execute("PRAGMA journal_mode=WAL").fetchone()[0]
        assert mode == "wal"
        writer.executescript("""
            CREATE TABLE releases(seq INTEGER PRIMARY KEY);
            CREATE TABLE current_readings(id TEXT PRIMARY KEY, minutes INTEGER);
            BEGIN;
            INSERT INTO releases VALUES (1);
            INSERT INTO current_readings VALUES ('001', 8), ('002', NULL);
            COMMIT;
        """)
        reader.execute("BEGIN")
        show("reader_starts", reader)
        writer.execute("BEGIN IMMEDIATE")
        writer.execute("INSERT INTO releases VALUES (2)")
        writer.executemany("UPDATE current_readings SET minutes=? WHERE id=?",
                           [(4, "001"), (0, "002")])
        show("writer_uncommitted", writer)
        show("reader_before_commit", reader)
        writer.execute("COMMIT")
        show("reader_after_commit", reader)
        reader.execute("COMMIT")

        reader.execute("BEGIN")
        show("reader_new_snapshot", reader)
        reader.execute("COMMIT")
        writer.execute("BEGIN IMMEDIATE")
        writer.execute("INSERT INTO releases VALUES (3)")
        writer.execute("UPDATE current_readings SET minutes=NULL WHERE id='002'")
        writer.execute("ROLLBACK")
        reader.execute("BEGIN")
        show("reader_after_rollback", reader)
        reader.execute("COMMIT")`;

export const correctionSnapshotOutput = `reader_starts:release=1;001=8,002=NA
writer_uncommitted:release=2;001=4,002=0
reader_before_commit:release=1;001=8,002=NA
reader_after_commit:release=1;001=8,002=NA
reader_new_snapshot:release=2;001=4,002=0
reader_after_rollback:release=2;001=4,002=0`;

export const readingCorrectionSnapshot = note(
  "hold-one-snapshot-across-report-queries",
  b(
    "Keep a two-query report on one committed snapshot",
    "Giữ hai truy vấn của báo cáo trên cùng bản dữ liệu đã cam kết",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The report needs a release number and its current readings. If the two queries read at different moments, a correction can commit between them and give the report a mismatched label. Test the boundary with two SQLite connections to the same database.",
          "Báo cáo cần số thứ tự công bố và các số đo tương ứng. Nếu hai truy vấn đọc ở hai thời điểm khác nhau, một bản sửa có thể cam kết giữa chừng, khiến nhãn báo cáo không còn khớp số đo. Hãy thử ranh giới đó bằng hai kết nối SQLite dùng chung cơ sở dữ liệu.",
        )[lang],
        method: b(
          "Run with Python 3.12 and SQLite. The script creates a temporary database and enables write-ahead logging (WAL) so one local writer can commit while an older read transaction stays open. The first read establishes its snapshot. The helper issues two SELECT statements, always inside an explicitly opened transaction. Observe the reader and writer separately; writer_uncommitted is the writer's private view, not a published report.",
          "Chạy với Python 3.12 và SQLite. Mã tạo cơ sở dữ liệu tạm và bật nhật ký ghi trước (WAL) để một bên ghi trên máy có thể cam kết trong khi giao dịch đọc cũ còn mở. Lần đọc đầu xác lập bản dữ liệu mà bên đọc sẽ thấy. Hàm hiển thị chạy hai câu SELECT, luôn trong giao dịch được mở rõ ràng. Xem riêng bên đọc và bên ghi; writer_uncommitted là dữ liệu riêng của bên ghi, không phải báo cáo đã công bố.",
        )[lang],
        worked: [
          pythonFence(correctionSnapshotCode),
          outputFence(correctionSnapshotOutput),
          b(
            "The open reader still reports release 1 after the writer commits. The next read transaction sees release 2 and both corrected readings, including the measured zero. The rolled-back release 3 changes neither the number nor the readings visible to the next reader. Keeping one read transaction prevents mixing release 1's number with release 2's readings.",
            "Sau khi bên ghi cam kết, giao dịch đọc đang mở vẫn báo mốc 1. Giao dịch đọc kế tiếp thấy mốc 2 và cả hai số đo đã sửa, kể cả số đo 0. Mốc 3 bị hoàn tác nên bên đọc tiếp theo không thấy đổi số mốc hay số đo. Dùng chung một giao dịch đọc giúp tránh ghép nhãn mốc 1 với số đo của mốc 2.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "Unlike the revision ledger, this deliberately small current-state table cannot reconstruct an old report after the reader closes. Choose explicit historical revisions for long-term reproducibility, and limit the time that readers hold open a snapshot. Do not assume SQLite WAL behavior applies to another engine or a network filesystem.",
          "Khác với sổ phiên bản, bảng trạng thái hiện tại trong bài không dựng lại được báo cáo cũ sau khi giao dịch đọc đóng. Muốn chạy lại lâu dài, lưu các phiên bản lịch sử rõ ràng, đồng thời giới hạn thời gian giữ giao dịch đọc. Không mặc định WAL của SQLite cũng hoạt động như vậy trên hệ quản trị khác hay hệ tệp mạng.",
        )[lang],
        practice: [
          b(
            "Replace the final ROLLBACK with COMMIT. Predict what the last reader will see. Does that change the earlier open reader's result?",
            "Đổi ROLLBACK cuối thành COMMIT. Dự đoán lần đọc cuối sẽ thấy gì. Kết quả của giao dịch đọc cũ có đổi không?",
          ),
          b(
            "The final line becomes release=3 with 001=4 and 002=NA. Earlier lines do not change. The first reader's consistent report is not evidence that the latest release must still be 1.",
            "Dòng cuối thành release=3 với 001=4 và 002=NA. Các dòng trước không đổi. Việc báo cáo đầu nhất quán không chứng minh bản mới nhất vẫn là mốc 1.",
          ),
        ],
        further: b(
          "Read [SQLite's isolation guide](https://www.sqlite.org/isolation.html) for snapshots in WAL mode.",
          "Xem [tài liệu SQLite về cách ly giao dịch](https://www.sqlite.org/isolation.html) để hiểu dữ liệu được nhìn thấy trong chế độ WAL.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why does the reader see release 1 immediately after the other connection commits release 2?",
    "Vì sao bên đọc vẫn thấy mốc 1 ngay sau khi kết nối kia cam kết mốc 2?",
  ),
  [
    b(
      "Its read transaction is still on the snapshot established before the commit.",
      "Giao dịch đọc vẫn dùng bản dữ liệu đã xác lập trước lúc cam kết.",
    ),
    b(
      "The writer's commit necessarily failed.",
      "Giao dịch ghi chắc chắn cam kết thất bại.",
    ),
    b(
      "A zero measurement makes SQLite ignore the new release.",
      "Số đo 0 khiến SQLite bỏ qua mốc công bố mới.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
