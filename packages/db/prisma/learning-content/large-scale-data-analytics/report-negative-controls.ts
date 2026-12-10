import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportNegativeControlsCode = `def gate(manifest, rows, minimum_measured):
    seen = set()
    measured = 0
    for shipment, state in rows:
        if shipment in seen:
            return "duplicate"
        if state not in {"ON", "LATE", "UNKNOWN"}:
            return "invalid-state"
        seen.add(shipment)
        measured += state in {"ON", "LATE"}
    if set(manifest) != seen:
        return "scope"
    if measured < minimum_measured:
        return "coverage"
    return "publish"

manifest = ["001", "002", "003", "004"]
clean = [("001", "ON"), ("002", "LATE"), ("003", "ON"), ("004", "UNKNOWN")]
fixtures = [
    ("clean", clean, "publish"),
    ("reordered", clean[::-1], "publish"),
    ("duplicate-and-missing", [*clean[:3], clean[0]], "duplicate"),
    ("other-id", [*clean[:3], ("999", "UNKNOWN")], "scope"),
    ("missing-evidence", [("001", "UNKNOWN"), *clean[1:]], "coverage"),
    ("unrecognized", [*clean[:3], ("004", "PENDING_SCAN")], "invalid-state"),
]
head = "previous-release"
for label, rows, expected in fixtures:
    actual = gate(manifest, rows, minimum_measured=3)
    if actual != expected:
        raise AssertionError(f"{label}: expected {expected}, got {actual}")
    if actual == "publish":
        head = label
    print(f"{label}:{actual};visible={head}")`;

export const reportNegativeControlsOutput = `clean:publish;visible=clean
reordered:publish;visible=reordered
duplicate-and-missing:duplicate;visible=reordered
other-id:scope;visible=reordered
missing-evidence:coverage;visible=reordered
unrecognized:invalid-state;visible=reordered`;

export const readingReportNegativeControls = note(
  "test-report-release-checks-with-deliberately-bad-input",
  b(
    "Prove the release check catches bad inputs",
    "Kiểm chứng bước chặn công bố bằng đầu vào cố ý sai",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A successful run on clean data does not prove the release checks work. Make one targeted change to a passing fixture, predict which check must fail, and verify that the visible release does not change. Keep a valid control too: rejecting everything is not a working gate.",
          "Chạy thành công với dữ liệu sạch chưa chứng minh bước chặn công bố hoạt động. Hãy sửa có chủ đích một chỗ trên bộ dữ liệu đạt, dự đoán bước nào phải chặn rồi kiểm tra rằng bản người dùng đang thấy không đổi. Cũng cần ca hợp lệ để đối chứng: chặn hết không phải là làm đúng.",
        )[lang],
        method: b(
          "This simulated gate assumes the manifest already has distinct IDs. A report must contain each manifest ID once, assign an allowed state and verify at least three shipments. The count of three is a training rule, not an operational standard. In this example validation checks duplicates and states before comparing scope, then checks coverage. The head is an in-memory stand-in for a release pointer.",
          "Bước chặn mô phỏng giả sử danh sách điều phối đã có mã không trùng. Báo cáo phải giữ mỗi mã đúng một lần, ghi trạng thái hợp lệ và có ít nhất ba đơn đã xác minh. Mốc ba chỉ dùng để luyện, không phải chuẩn vận hành. Ví dụ kiểm tra trùng mã và trạng thái trước, rồi so phạm vi và cuối cùng kiểm tra số có xác minh. Con trỏ hiện hành ở đây chỉ là một biến trong bộ nhớ.",
        )[lang],
        worked: [
          pythonFence(reportNegativeControlsCode),
          outputFence(reportNegativeControlsOutput),
          b(
            "Reordering passes. Replacing a row with a duplicate preserves the row count but fails before coverage is evaluated. Replacing a distinct ID with an outside ID preserves uniqueness but fails scope. Removing evidence without removing an ID fails coverage. Every blocked candidate leaves the visible pointer unchanged.",
            "Đảo dòng vẫn đạt. Lặp một mã thay cho dòng khác giữ nguyên số dòng nhưng bị chặn trước khi xét mức độ xác minh. Đổi sang một mã ngoài danh sách không tạo mã trùng, nhưng sai phạm vi. Bỏ bằng chứng mà vẫn giữ mã thì không đủ đơn đã xác minh. Mọi bản bị chặn đều không đổi con trỏ hiện hành.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Confirm the test detects a removed guard",
          "Thử bỏ một điều kiện để xem phép thử có phát hiện không",
        ),
        variation: b(
          "Temporarily bypass the coverage check. The clean and reordered cases still pass, but the missing-evidence case now gives the wrong decision and raises AssertionError. Restore the check. This is a local test of gate logic, not a claim about other readers, transactions or crash recovery.",
          "Tạm bỏ bước kiểm tra số đã xác minh. Hai ca sạch và đảo dòng vẫn qua, nhưng ca thiếu bằng chứng bị quyết định sai và báo AssertionError. Sau đó khôi phục bước kiểm tra. Đây là phép thử cục bộ cho quy tắc chặn, không kiểm chứng lượt đọc khác, giao dịch hay khả năng khôi phục khi máy lỗi.",
        )[lang],
        practice: [
          b(
            "Set minimum_measured to 4 without changing the records. Which fixture fails its expectation first? What ought you to change in the test before interpreting a new policy?",
            "Đặt minimum_measured thành 4 mà không sửa dữ liệu. Ca nào sai so với kết quả dự kiến đầu tiên? Cần đổi gì trong phép thử trước khi đánh giá chính sách mới?",
          ),
          b(
            "The clean case now fails coverage with only three confirmed shipments. Update the documented policy and expected outcomes, and create a valid four-confirmed control. Do not remove the assertion just to get a passing run.",
            "Ca sạch chỉ có ba đơn xác nhận nên không đạt mốc mới. Hãy cập nhật chính sách đã ghi, các kết quả dự kiến và tạo một ca hợp lệ có bốn đơn xác nhận. Đừng xóa phần kiểm tra chỉ để mã chạy qua.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "What should a negative release test verify in addition to the failure reason?",
    "Ngoài lý do từ chối, ca thử sai cần kiểm tra thêm gì?",
  ),
  [
    b(
      "The visible release did not change.",
      "Bản người dùng đang thấy không đổi.",
    ),
    b(
      "Every valid report is also rejected.",
      "Mọi báo cáo hợp lệ cũng bị chặn.",
    ),
    b(
      "The invalid report has a newer filename.",
      "Báo cáo sai có tên tệp mới hơn.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
