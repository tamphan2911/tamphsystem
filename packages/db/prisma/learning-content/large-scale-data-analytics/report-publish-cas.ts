import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportPublishCasCode = `import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

def promote(db, *, expected_generation, version, revision):
    # Validate immutable artifacts before calling this function.
    with db:
        db.execute("BEGIN IMMEDIATE")
        generation, current, current_revision = db.execute(
            "SELECT generation, version, revision FROM head WHERE id = 1"
        ).fetchone()
        if (version, revision) == (current, current_revision):
            return "already-current"
        if expected_generation != generation:
            return "stale-head"
        if revision <= current_revision:
            return "old-evidence"
        db.execute(
            "UPDATE head SET generation = generation + 1, version = ?, revision = ? WHERE id = 1",
            (version, revision),
        )
        return "published"

def head(db):
    generation, version, revision = db.execute(
        "SELECT generation, version, revision FROM head WHERE id = 1"
    ).fetchone()
    return f"g{generation}:{version}:r{revision}"

with TemporaryDirectory() as directory:
    path = Path(directory) / "release.db"
    with closing(sqlite3.connect(path)) as a, closing(sqlite3.connect(path)) as b:
        with a:
            a.execute("CREATE TABLE head(id INTEGER PRIMARY KEY CHECK(id = 1), "
                      "generation INTEGER NOT NULL, version TEXT NOT NULL, revision INTEGER NOT NULL)")
            a.execute("INSERT INTO head VALUES (1, 8, 'initial', 40)")
        generation_seen_by_b = b.execute("SELECT generation FROM head").fetchone()[0]
        print("start:" + head(a))
        print("A:" + promote(a, expected_generation=8, version="corrected", revision=42))
        print("B:" + promote(b, expected_generation=generation_seen_by_b, version="earlier", revision=41))
        print("B-refreshed:" + promote(b, expected_generation=9, version="earlier", revision=41))
        print("A-retry:" + promote(a, expected_generation=8, version="corrected", revision=42))
        print("end:" + head(b))`;

export const reportPublishCasOutput = `start:g8:initial:r40
A:published
B:stale-head
B-refreshed:old-evidence
A-retry:already-current
end:g9:corrected:r42`;

export const readingReportPublishCas = note(
  "prevent-stale-writers-from-replacing-a-newer-report",
  b(
    "Stop a stale writer from replacing a newer report",
    "Ngăn bản dựng cũ ghi đè báo cáo mới hơn",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A pointer switch can be atomic while still letting the wrong writer win. Two jobs may both build from the release they saw earlier. Give the head an increasing generation to detect any intervening publication, and keep the input revision separate so a refreshed job cannot publish older evidence. The generation orders publication attempts that succeed; the revision orders evidence in this one source stream.",
          "Thay con trỏ trong một thao tác vẫn có thể để bên ghi nhầm thắng. Hai tác vụ có thể cùng dựng báo cáo dựa trên bản hiện hành mà cả hai đã đọc trước đó. Gắn số thế hệ tăng dần cho con trỏ để phát hiện đã có lần công bố xen vào. Giữ số bản sửa của dữ liệu riêng để tác vụ đọc lại con trỏ không đưa bằng chứng cũ lên. Số thế hệ xếp thứ tự các lần công bố thành công; số bản sửa xếp thứ tự bằng chứng trong một nguồn.",
        )[lang],
        method: b(
          "Run in Python 3.12 with SQLite from the standard library. Two connections model an interleaving on a shared database: B reads generation 8, A commits, then B attempts its switch. A transaction takes the write lock before reading the current head. It recognizes the exact current version and revision as a retry. Otherwise it rejects an unexpected generation or an input revision that is not strictly newer. Artifact validation happens before this transaction and requires immutable version files.",
          "Chạy bằng Python 3.12 với SQLite trong thư viện chuẩn. Hai kết nối mô phỏng lượt thao tác xen nhau trên cùng cơ sở dữ liệu: B đọc thế hệ 8, A chốt, rồi B mới thử đổi con trỏ. Giao dịch lấy khóa ghi trước khi đọc con trỏ hiện tại. Nếu cả mã phiên bản lẫn số bản sửa trùng bản hiện hành thì nhận diện là chạy lại. Các trường hợp khác bị từ chối nếu số thế hệ không như dự kiến hoặc dữ liệu không mới hơn. Tệp phải được kiểm tra trước và không được sửa sau khi kiểm tra.",
        )[lang],
        worked: [
          pythonFence(reportPublishCasCode),
          outputFence(reportPublishCasOutput),
          b(
            "The lock serializes head checks with pointer updates. B first fails because its head observation is stale. After reading the new generation it still fails, this time because revision 41 precedes revision 42. Retrying A does not advance generation again. A real rollback is a separate authorized operation; a routine retry must not implicitly roll back current evidence.",
            "Khóa buộc việc kiểm tra con trỏ và cập nhật diễn ra nối tiếp. B bị từ chối lần đầu vì dùng số thế hệ đã cũ. Đọc lại số thế hệ mới vẫn không được: lần này vì bản sửa 41 có trước 42. Chạy lại A không tăng số thế hệ lần nữa. Quay lui thật sự cần thao tác có phê duyệt riêng; chạy lại thông thường không được âm thầm đưa bằng chứng cũ lên.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "A newer source does not bypass the generation check",
          "Dữ liệu mới hơn không bỏ qua bước kiểm tra thế hệ",
        ),
        variation: b(
          "Change B's revision to 43 in both calls. The first call still fails. A refreshed attempt can publish after rechecking eligibility; in a workflow that validates differences against the previous head, it also needs a new comparison against A's output. This lab models one database and monotonically assigned revisions, not a distributed lock, multi-source version ordering, or remote artifact durability.",
          "Đổi số bản sửa của B thành 43 trong cả hai lần gọi. Lần đầu vẫn bị từ chối. Sau khi đọc lại và kiểm tra điều kiện, B mới có thể công bố. Nếu quy trình yêu cầu so phần thay đổi với bản hiện hành, phải đối chiếu lại với kết quả của A. Bài chỉ mô phỏng một cơ sở dữ liệu và số bản sửa được cấp tăng dần, không phải khóa phân tán, thứ tự phiên bản nhiều nguồn hay độ bền của kho tệp từ xa.",
        )[lang],
        practice: [
          b(
            "Run the revision-43 variation. What final head appears, and why can A no longer use its retry to publish?",
            "Chạy trường hợp bản sửa 43. Con trỏ cuối trỏ tới đâu? Vì sao A không thể công bố bằng lệnh chạy lại?",
          ),
          b(
            "The final head is g10:earlier:r43. The version label does not establish age. A's version is no longer current, and its expected generation 8 no longer matches.",
            "Con trỏ cuối là g10:earlier:r43. Tên phiên bản không cho biết dữ liệu cũ hay mới. Bản của A không còn hiện hành và thế hệ dự kiến 8 không còn khớp.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Why check the source revision even after the writer refreshes the head generation?",
    "Vì sao vẫn kiểm tra số bản sửa của nguồn sau khi bên ghi đã đọc lại thế hệ hiện hành?",
  ),
  [
    b(
      "A writer can observe the newest head while holding an older build.",
      "Bên ghi có thể đã thấy con trỏ mới nhất nhưng vẫn cầm báo cáo dựng từ dữ liệu cũ.",
    ),
    b(
      "Source revision and generation always increase together by one.",
      "Số bản sửa và thế hệ luôn cùng tăng đúng một.",
    ),
    b(
      "The revision replaces the need to check input artifacts.",
      "Số bản sửa thay được việc kiểm tra tệp đầu vào.",
    ),
  ],
  { correct: 0, minutes: 42 },
);
