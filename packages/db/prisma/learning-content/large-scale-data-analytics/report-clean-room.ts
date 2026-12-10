import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportCleanRoomCode = `import json
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

# The worker accepts a complete input path instead of guessing from cwd.
worker = """
from pathlib import Path
import json
import sys

source = Path(sys.argv[1])
rows = json.loads(source.read_text(encoding="utf-8"))
known = sum(state in {"ON", "LATE"} for state in rows)
on_time = rows.count("ON")
print(f"dispatches={len(rows)},measured={known},on_time={on_time}")
"""

with TemporaryDirectory() as folder:
    root = Path(folder).resolve()
    bundle, desk = root / "bundle", root / "review-desk"
    bundle.mkdir()
    desk.mkdir()
    script = bundle / "summary.py"
    script.write_text(worker, encoding="utf-8")
    source = bundle / "shift.json"
    source.write_text(json.dumps(["ON", "LATE", "UNKNOWN", "ON"]), encoding="utf-8")
    (desk / "shift.json").write_text(json.dumps(["ON"]), encoding="utf-8")

    def run(input_path, working_directory):
        return subprocess.check_output(
            [sys.executable, str(script), str(input_path)],
            cwd=working_directory, text=True, timeout=15,
        ).strip()

    first = run(source, bundle)
    independent = run(source, desk)
    decoy = run("shift.json", desk)
    print("bundle:", first)
    print("independent:", independent)
    print("relative path:", decoy)
    print("explicit run agrees:", first == independent)
    print("relative run agrees:", first == decoy)`;

export const reportCleanRoomOutput = `bundle: dispatches=4,measured=3,on_time=2
independent: dispatches=4,measured=3,on_time=2
relative path: dispatches=1,measured=1,on_time=1
explicit run agrees: True
relative run agrees: False`;

export const readingReportCleanRoom = note(
  "rehearse-a-clean-room-handoff-with-an-explicit-input-path",
  b(
    "Rehearse the capstone handoff from another directory",
    "Diễn tập bàn giao bài cuối khóa từ một thư mục khác",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Another analyst should be able to start a new process outside your project folder. A script can appear reproducible when run from your desk but silently read a same-named file in someone else's working directory. A successful exit code only says the command completed, not that it used the intended evidence.",
          "Người khác cần chạy được tiến trình mới ở ngoài thư mục dự án của bạn. Một đoạn mã có vẻ chạy lại được trên máy bạn nhưng có thể âm thầm đọc tệp trùng tên trong thư mục làm việc của người khác. Mã thoát thành công chỉ nói lệnh đã chạy xong, không nói đã dùng đúng dữ liệu.",
        )[lang],
        method: b(
          "The script creates a tiny bundle and a separate review directory containing a different shift.json. It launches the worker in a fresh Python process on each run. Run the whole block locally with Python 3.12. Nothing from the capstone is downloaded or modified. For the real handoff, record the exact input bundle, runtime and command rather than copying the temporary absolute paths.",
          "Mã tạo một gói dữ liệu nhỏ và thư mục kiểm tra riêng có tệp shift.json khác nội dung. Mỗi lần chạy khởi động tiến trình Python mới. Chạy cả khối trên máy bằng Python 3.12, không tải hay sửa đầu vào bài cuối khóa. Khi bàn giao thật, ghi đúng gói dữ liệu, môi trường và lệnh, đừng chép các đường dẫn tuyệt đối tạm thời trong ví dụ.",
        )[lang],
        worked: [
          pythonFence(reportCleanRoomCode),
          outputFence(reportCleanRoomOutput),
          b(
            "The first two runs use the same explicit path and agree. The third run exits successfully but uses the one-row file in the review directory. For the capstone appendix, include input filenames and fingerprints, how to locate or pass them, pinned tool versions, the launch command, a small expected output and the approved correction as a separate rerun. Ask a partner to verify the input identity before interpreting the counts.",
            "Hai lần đầu dùng đúng cùng một đường dẫn nên khớp. Lần thứ ba chạy xong nhưng đọc tệp chỉ có một dòng trong thư mục kiểm tra. Trong phụ lục bài cuối khóa, ghi tên tệp và mã băm, cách trỏ tới đầu vào, phiên bản công cụ, lệnh chạy, mẫu kết quả nhỏ và lần chạy riêng cho dữ liệu đã được phép sửa. Nhờ bạn học xác nhận đúng đầu vào trước khi đọc số đếm.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Missing evidence should be a visible failure",
          "Thiếu đầu vào phải báo lỗi rõ",
        ),
        variation: b(
          "A default fallback file or an existing output can mask a missing input. Remove the same-named file in the review directory and try the relative command again; it should fail visibly. Neither matching counts nor matching an output hash verifies input identity if the input itself was not pinned and checked.",
          "Tệp mặc định hoặc kết quả còn sót có thể che việc thiếu đầu vào. Xóa tệp trùng tên ở thư mục kiểm tra rồi thử lại lệnh dùng đường dẫn tương đối; lần này phải báo lỗi. Số đếm hay mã băm đầu ra có khớp cũng không chứng minh đúng đầu vào nếu chưa cố định và đối chiếu tệp đầu vào.",
        )[lang],
        practice: [
          b(
            "Change the decoy's list to four shipments with three measured and two on time, in a different order. Run again. What still fails the independent handoff even though the summary matches?",
            "Đổi tệp trùng tên thành bốn đơn, có ba đơn xác minh và hai đơn đúng hẹn, nhưng sắp thứ tự khác. Chạy lại. Vì sao vẫn chưa đạt bàn giao dù bảng tổng hợp khớp?",
          ),
          b(
            "The relative command still loads a different file. Keep the comparison of expected counts, but also verify the source path and its fingerprint against the documented bundle.",
            "Lệnh tương đối vẫn đọc tệp khác. Vẫn đối chiếu số đếm, đồng thời phải kiểm tra đường dẫn và mã băm nguồn với gói dữ liệu đã ghi.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Which check would catch a same-named but different source even if its counts are identical?",
    "Bước nào phát hiện tệp trùng tên nhưng khác nội dung dù số đếm giống nhau?",
  ),
  [
    b(
      "Compare the input fingerprint against the pinned bundle.",
      "Đối chiếu mã băm đầu vào với gói dữ liệu đã chốt.",
    ),
    b(
      "Check only whether the process exits successfully.",
      "Chỉ xem tiến trình có chạy xong không.",
    ),
    b("Compare only the number of output rows.", "Chỉ so số dòng đầu ra."),
  ],
  { correct: 0, minutes: 40 },
);
