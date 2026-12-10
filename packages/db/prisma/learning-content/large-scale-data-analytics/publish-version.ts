import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const publishVersionCode = `from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import os

FILES = ("counts.csv", "notes.txt")

def digest(path):
    return sha256(path.read_bytes()).hexdigest()

def validate(version_path):
    with (version_path / "manifest.json").open(encoding="utf-8") as source:
        manifest = json.load(source)
    if manifest["version"] != version_path.name or set(manifest["files"]) != set(FILES):
        raise ValueError("wrong version or file list")
    for filename in FILES:
        if manifest["files"][filename] != digest(version_path / filename):
            raise ValueError("file differs: " + filename)

def prepare(version_path, counts, notes):
    version_path.mkdir()
    (version_path / "counts.csv").write_text(counts, encoding="utf-8", newline="")
    (version_path / "notes.txt").write_text(notes, encoding="utf-8", newline="")
    manifest = {"version": version_path.name, "files": {f: digest(version_path / f) for f in FILES}}
    (version_path / "manifest.json").write_text(json.dumps(manifest, sort_keys=True), encoding="utf-8")

def activate(root, version):
    validate(root / version)
    # Same parent directory: there is only one reader-facing pointer switch.
    pending = root / "CURRENT.next"
    pending.write_text(version + "\\n", encoding="ascii", newline="")
    os.replace(pending, root / "CURRENT")

def read_visible(root):
    version = (root / "CURRENT").read_text(encoding="ascii").strip()
    path = root / version
    validate(path)
    counts = (path / "counts.csv").read_text(encoding="utf-8").splitlines()[-1]
    notes = (path / "notes.txt").read_text(encoding="utf-8").strip()
    return f"{version}:{counts};{notes}"

with TemporaryDirectory() as folder:
    root = Path(folder)
    prepare(root / "v1", "hub,orders,observed\\nN,6,3\\n", "close")
    activate(root, "v1")
    print("initial:" + read_visible(root))

    # Simulate interruption and a separate corrupt retry; neither reaches CURRENT.
    incomplete = root / "v2-incomplete"
    incomplete.mkdir()
    (incomplete / "counts.csv").write_text("hub,orders,observed\\nN,6,4\\n", encoding="utf-8")
    corrupt = root / "v2-corrupt"
    prepare(corrupt, "hub,orders,observed\\nN,6,4\\n", "revised")
    (corrupt / "notes.txt").write_text("different", encoding="utf-8")
    for version in ("v2-incomplete", "v2-corrupt"):
        try:
            activate(root, version)
        except (FileNotFoundError, ValueError) as exc:
            print(f"rejected:{version}:{type(exc).__name__}")
        else:
            raise AssertionError("an invalid version should not be visible")
        print("visible:" + read_visible(root))

    prepare(root / "v2", "hub,orders,observed\\nN,6,4\\n", "revised")
    activate(root, "v2")
    print("published:" + read_visible(root))
    activate(root, "v2")
    print("retry:" + read_visible(root))`;

export const publishVersionOutput = `initial:v1:N,6,3;close
rejected:v2-incomplete:FileNotFoundError
visible:v1:N,6,3;close
rejected:v2-corrupt:ValueError
visible:v1:N,6,3;close
published:v2:N,6,4;revised
retry:v2:N,6,4;revised`;

export const readingPublishVersion = note(
  "publish-complete-report-versions",
  b(
    "Publish one complete report version at a time",
    "Công bố từng phiên bản báo cáo đầy đủ",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A Spark retry can return the correct counts after a task fails. It does not make a report and its notes visible together when an application writes them separately. Stage a complete version, validate it, then make one pointer change. A reader takes the version once so the counts and notes come from the same build.",
          "Spark có thể chạy lại tác vụ lỗi và trả số đếm đúng. Nhưng khi ứng dụng ghi báo cáo và ghi chú riêng, Spark không bảo đảm người đọc thấy cả hai cùng lúc. Hãy ghi đủ vào một phiên bản mới, đối chiếu rồi mới đổi một con trỏ. Người đọc lấy mã phiên bản một lần để số đếm và ghi chú luôn thuộc cùng lượt tạo.",
        )[lang],
        method: b(
          "Run locally with Python 3.12; no Spark or download is needed. Each version holds counts.csv, notes.txt and a JSON manifest listing SHA-256 digests of the two files. The writer closes and validates them before replacing CURRENT with a pointer file from the same directory. Only one writer is allowed in this teaching case. Committed version folders are kept unchanged.",
          "Chạy trên máy với Python 3.12, không cần Spark hay tệp tải. Mỗi phiên bản gồm counts.csv, notes.txt và danh mục JSON ghi giá trị băm SHA-256 của hai tệp. Phần ghi đóng tệp rồi đối chiếu trước khi thay CURRENT bằng tệp con trỏ trong cùng thư mục. Bài chỉ có một tiến trình ghi. Các thư mục đã công bố không bị sửa.",
        )[lang],
        worked: [
          pythonFence(publishVersionCode),
          outputFence(publishVersionOutput),
          b(
            "An incomplete build has only the counts file, so it cannot become current. A later build has both files, but one no longer matches its manifest and is also rejected. Readers see v1 until a complete v2 is activated. Repeating activation of the same validated v2 does not append rows or alter its files. The report's second count changes from three measured to four with the same six dispatches.",
            "Bản tạo dở chỉ có tệp số đếm nên không thể trở thành bản hiện hành. Bản sau có đủ hai tệp nhưng một tệp không còn khớp danh mục, nên cũng bị loại. Người đọc vẫn thấy v1 cho đến khi v2 đầy đủ được công bố. Kích hoạt lại v2 đã đối chiếu không nối thêm dòng hay sửa tệp. Số đơn có số đo tăng từ ba lên bốn, còn tổng đơn vẫn là sáu.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "This example tests logical publication, not power-loss durability, protection against a malicious writer, or a race between simultaneous writers. A production design needs verified storage semantics and a durable, concurrency-safe commit; an object store may not offer filesystem rename. Keep the old versions as needed for readers and rollback.",
          "Bài kiểm tra thứ tự công bố, không chứng minh dữ liệu còn nguyên khi mất điện, không chống tiến trình ghi cố tình sửa sai và không xử lý hai bên ghi cùng lúc. Hệ thật cần kiểm tra đặc tính kho lưu trữ và cách chốt bền vững, an toàn khi ghi đồng thời; kho đối tượng có thể không hỗ trợ đổi tên như hệ tệp. Giữ các bản cũ khi người đọc còn dùng hoặc cần quay lui.",
        )[lang],
        practice: [
          b(
            "At the end, point CURRENT back to the still-intact v1 with activate(root, 'v1') and print read_visible(root). What changes? What does not get written again?",
            "Cuối bài, dùng activate(root, 'v1') đưa CURRENT về v1 còn nguyên, rồi in read_visible(root). Phần nào đổi? Phần nào không phải ghi lại?",
          ),
          b(
            "The reader sees v1:N,6,3;close. Only the pointer is replaced; neither version's report files need to be regenerated. Both remain available.",
            "Người đọc thấy v1:N,6,3;close. Chỉ tệp con trỏ được thay; không cần tạo lại tệp báo cáo của bản nào. Cả hai phiên bản vẫn còn.",
          ),
        ],
        further: b(
          "Check [Python os.replace](https://docs.python.org/3.12/library/os.html#os.replace) for the same-filesystem replacement behavior.",
          "Xem [os.replace của Python](https://docs.python.org/3.12/library/os.html#os.replace) để tra hành vi thay tệp trong cùng hệ tệp.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What should happen if the notes file no longer matches its manifest digest?",
    "Nếu tệp ghi chú không còn khớp giá trị băm trong danh mục thì nên làm gì?",
  ),
  [
    b(
      "Reject the candidate version and keep the current pointer unchanged.",
      "Loại bản đang xét và giữ nguyên con trỏ hiện hành.",
    ),
    b(
      "Show the new counts with the old notes.",
      "Hiện số đếm mới cùng ghi chú cũ.",
    ),
    b(
      "Publish it because the counts file exists.",
      "Công bố vì tệp số đếm đã có.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
