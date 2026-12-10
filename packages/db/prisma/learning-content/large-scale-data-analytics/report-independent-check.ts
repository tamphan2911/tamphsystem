import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportIndependentCheckCode = `from collections import Counter

# A reviewer derives this small reference from dispatch and proof records.
# State: ON, LATE, or UNKNOWN. These IDs were selected before the report ran.
reference = [("004", "N", "ON"), ("4", "N", "LATE"), ("015", "S", "UNKNOWN"), ("020", "S", "ON")]
candidate = [("004", "N", "LATE"), ("4", "N", "ON"), ("015", "S", "UNKNOWN"), ("020", "S", "ON")]

def index(rows):
    values = {}
    for key, hub, state in rows:
        if not key or key in values or state not in {"ON", "LATE", "UNKNOWN"}:
            raise ValueError("invalid state or duplicate/empty ID")
        values[key] = (hub, state)
    return values

def differences(expected_rows, candidate_rows):
    expected, actual = index(expected_rows), index(candidate_rows)
    print("same hub/state counts:", Counter(expected.values()) == Counter(actual.values()))
    for key in sorted(expected.keys() | actual.keys()):
        if expected.get(key) != actual.get(key):
            left = "/".join(expected[key]) if key in expected else "ABSENT"
            right = "/".join(actual[key]) if key in actual else "ABSENT"
            print(f"{key}: {left} -> {right}")

differences(reference, candidate)`;

export const reportIndependentCheckOutput = `same hub/state counts: True
004: N/ON -> N/LATE
4: N/LATE -> N/ON`;

export const readingReportIndependentCheck = note(
  "reconcile-report-evidence-against-an-independent-reference",
  b(
    "Check individual shipments against an independent reference",
    "Đối chiếu từng vận đơn với nguồn kiểm tra độc lập",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "If you use the report's own transformed rows to produce the answer key, both sides can share the same mistake. For a small reference set, derive the expected result independently from the original dispatch rules and proof records. Choose cases before running the main pipeline. Include the exact promise boundary, unresolved cases and similar-looking text identifiers.",
          "Nếu dùng chính các dòng đã xử lý của báo cáo để lập đáp án, hai bên có thể cùng sai một chỗ. Với một nhóm nhỏ, hãy tự xác định kết quả từ quy tắc điều phối và hồ sơ xác nhận gốc, độc lập với báo cáo. Chọn các ca trước khi chạy quy trình chính. Nên có đơn đến đúng mốc cam kết, đơn chưa rõ và các mã nhìn giống nhau.",
        )[lang],
        method: b(
          "This fixture is a complete four-shipment validation extract, not a random sample. ON means verified on time, LATE verified late, and UNKNOWN an unresolved status. The independent reviewer found that 004 arrived at its promise and 4 arrived just after its own promise. The source IDs are strings, so the two rows are distinct. Compare both scope and the (hub, state) pair by exact ID. In a large pipeline, first filter the candidate to the same preselected scope.",
          "Bộ kiểm tra gồm đủ bốn đơn đã chọn, không phải mẫu ngẫu nhiên. ON là xác nhận đúng hẹn, LATE là xác nhận trễ, UNKNOWN là chưa rõ. Người đối soát độc lập thấy đơn 004 đến đúng mốc cam kết, còn đơn 4 đến ngay sau mốc của mình. Mã gốc là chuỗi nên đây là hai đơn khác nhau. Dùng mã chính xác để so cả phạm vi lẫn cặp (điểm, trạng thái). Với dữ liệu lớn, trước hết lọc báo cáo vào đúng phạm vi đã chọn.",
        )[lang],
        worked: [
          pythonFence(reportIndependentCheckCode),
          outputFence(reportIndependentCheckOutput),
          b(
            "The two incorrect states cancel in the N totals. A hub-level check misses them. The per-ID comparison flags both shipments and retains the unresolved 015 without change. That evidence demonstrates a defect in the tested case, not how often the defect occurs across the whole fleet.",
            "Hai trạng thái sai bù nhau trong tổng của N nên kiểm tra theo điểm không phát hiện. Đối chiếu từng mã chỉ ra cả hai đơn và giữ nguyên đơn 015 chưa rõ. Bằng chứng cho thấy lỗi ở các ca đã kiểm tra, chưa nói lỗi xảy ra thường xuyên đến đâu trên toàn hệ thống.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Absence is not an unresolved state",
          "Vắng dòng không đồng nghĩa chưa rõ kết quả",
        ),
        variation: b(
          "If the pipeline omits 015, the report has lost a manifest row. That is different from keeping 015 with UNKNOWN. If an unexpected ID appears in the validation extract, report it even if another missing ID makes the total row count look right.",
          "Nếu quy trình bỏ 015, báo cáo đã làm mất một dòng trong danh sách điều phối. Điều đó khác với giữ 015 và ghi UNKNOWN. Nếu xuất hiện mã ngoài phạm vi kiểm tra, vẫn phải ghi nhận, kể cả khi một mã khác mất đi khiến tổng số dòng nhìn có vẻ đúng.",
        )[lang],
        practice: [
          b(
            "Replace candidate row 015 with a new row 099 at S, also UNKNOWN. Run the comparison and decide which outputs show a scope defect.",
            "Trong candidate, thay dòng 015 bằng mã mới 099 tại S, vẫn ghi UNKNOWN. Chạy lại rồi chỉ ra dòng nào cho thấy sai phạm vi.",
          ),
          b(
            "The count comparison still passes, but 015 changes from S/UNKNOWN to ABSENT and 099 changes from ABSENT to S/UNKNOWN. Both are scope defects.",
            "Số đếm vẫn khớp, nhưng 015 đổi từ S/UNKNOWN sang ABSENT và 099 đổi theo chiều ngược lại. Cả hai đều là lỗi phạm vi.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Why should the validation reference come from independent evidence?",
    "Vì sao nên lập bảng kiểm tra từ bằng chứng độc lập?",
  ),
  [
    b(
      "A shared transformation can reproduce the same mistake in both outputs.",
      "Cùng một bước xử lý có thể tạo cùng một lỗi ở cả hai kết quả.",
    ),
    b(
      "An independent set guarantees a precise fleet error rate.",
      "Tập kiểm tra độc lập bảo đảm ước lượng đúng tỷ lệ lỗi toàn hệ thống.",
    ),
    b(
      "Only independent evidence can contain numeric values.",
      "Chỉ bằng chứng độc lập mới có giá trị dạng số.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
