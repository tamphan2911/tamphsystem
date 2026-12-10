import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b } from "./contract";

export const readingReportProjectRehearsal = note(
  "rehearse-the-dispatch-brief-and-reproducibility-appendix",
  b(
    "Rehearse the brief and appendix before the capstone",
    "Diễn tập bản đề xuất và phụ lục trước bài cuối khóa",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A manager needs an actionable brief; a reviewer needs enough detail to reproduce it. Use the same input versions and named tables in both, and separate confirmed outcomes, explanations to investigate, and the finding that would make you change course.",
          "Quản lý cần bản đề xuất có thể hành động; người kiểm tra cần đủ chi tiết để chạy lại. Dùng cùng phiên bản đầu vào và tên bảng trong cả hai, đồng thời tách kết quả đã xác nhận, cách giải thích cần điều tra và bằng chứng khiến bạn đổi hướng.",
        )[lang],
        method: b(
          "This rehearsal is independent of the final project. One closed shift has 18 dispatches: eight on time, four late, and six unresolved. Of the unresolved, four lack a scan, one is pending and one has a hub conflict. Three orders have route issues; two of those are also among the six unresolved. There is one shift of capacity. Compare checking the source feed with reviewing the four confirmed late outcomes. Write a short brief with a clear owner and a finding that could overturn it, plus a handoff checklist.",
          "Tình huống diễn tập tách khỏi bài cuối khóa. Một ca đã chốt có 18 đơn: tám đúng hẹn, bốn trễ và sáu chưa rõ. Trong nhóm chưa rõ có bốn đơn thiếu lượt quét, một đang đi và một sai điểm. Ba đơn có vấn đề tuyến; hai trong số đó cũng nằm trong nhóm sáu đơn chưa rõ. Chỉ có một ca để xử lý. So hai hướng: kiểm tra luồng dữ liệu hoặc xem bốn đơn đã xác nhận trễ. Viết đề xuất ngắn nêu người phụ trách, bằng chứng có thể làm đổi hướng, và danh sách bàn giao.",
        )[lang],
        worked: [
          b(
            "| Measure | Counts | Reading |\n| --- | ---: | --- |\n| Coverage | 12/18 | Six dispatches are unresolved. |\n| On time among measured | 8/12 | Four known late; no full-roster on-time estimate. |\n| At least one issue here | 6 + 3 − 2 = 7 | Unresolved or route issue, without double counting. |",
            "| Chỉ tiêu | Số đếm | Cách đọc |\n| --- | ---: | --- |\n| Có số đo | 12/18 | Sáu đơn chưa rõ kết quả. |\n| Đúng hẹn trong nhóm có số đo | 8/12 | Bốn đơn xác nhận trễ; chưa biết tỷ lệ đúng hẹn toàn bộ. |\n| Có ít nhất một vấn đề trong bài | 6 + 3 − 2 = 7 | Chưa rõ kết quả hoặc có vấn đề tuyến, không đếm hai lần. |",
          )[lang],
          b(
            "Example recommendation: Ask the data owner to match the four missing-scan IDs against delivery proofs and the export log this shift. Six of 18 outcomes are unresolved. Reviewing the four confirmed delays first is also defensible if a contractual incident requires immediate attention. Change course if recipient records independently confirm additional delays concentrated on the same route, rather than revealing an export gap. Do not claim that route quality caused any delay.",
            "Đề xuất mẫu: Ca này, đề nghị người phụ trách dữ liệu đối chiếu bốn mã thiếu lượt quét với xác nhận giao hàng và nhật ký xuất tệp. Sáu trong 18 đơn chưa rõ kết quả. Ưu tiên kiểm tra bốn đơn trễ cũng hợp lý nếu có sự cố hợp đồng cần xử lý ngay. Đổi hướng nếu xác nhận độc lập của người nhận cho thấy có thêm đơn trễ tập trung trên cùng tuyến, thay vì chỉ thiếu dữ liệu khi xuất. Không kết luận vấn đề tuyến gây ra chậm trễ.",
          )[lang],
          b(
            "Appendix checklist for the real project: include exact input hashes and versions; the runnable Spark command and script; one state-count reconciliation and the separate route check; an independent fresh-folder result; and the effect of one approved edit with all other inputs fixed. In the brief, cite the labeled table and state which claims the report cannot support.",
            "Danh sách phụ lục cho bài thật: ghi mã băm và phiên bản đúng của đầu vào; lệnh và mã Spark chạy được; phần đối chiếu số đếm theo trạng thái và phần kiểm tra tuyến riêng; kết quả chạy lại từ thư mục mới; tác động của đúng một lần sửa được phép, giữ các đầu vào khác. Trong bản đề xuất, dẫn bảng đã ghi nhãn và nói rõ kết luận nào báo cáo chưa hỗ trợ.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Predeclare what must stay unchanged after a correction",
          "Ghi trước phần phải giữ nguyên sau khi sửa",
        ),
        variation: b(
          "If one missing scan is later verified as on time, the roster stays 18, measured becomes 13, and known on time becomes nine. Route issues stay at three if the lookup is untouched, but overlap may change depending on that shipment. Compare an actual rerun against these expectations, not merely the new headline rate.",
          "Nếu một đơn thiếu quét sau đó được xác nhận đúng hẹn, tổng vẫn 18, số có đo lên 13 và số đúng hẹn lên chín. Nếu không sửa bảng tuyến, số đơn có vấn đề tuyến vẫn là ba, nhưng phần giao có thể đổi tùy đơn. So kết quả chạy thật với dự kiến này, không chỉ nhìn tỷ lệ mới.",
        )[lang],
        practice: [
          b(
            "Write a three-sentence brief that instead prioritizes the known delays. Keep the same counts and state what would still send you back to the source feed.",
            "Viết ba câu đề xuất ưu tiên kiểm tra các đơn đã xác nhận trễ. Giữ nguyên số đếm và chỉ ra điều gì khiến bạn quay lại kiểm tra luồng dữ liệu.",
          ),
          b(
            "Ask the route supervisor to review the four confirmed delays if they require immediate remediation. The review covers measured outcomes only (12/18), so it cannot attribute the other six to the route. If the proofs or times disagree with the scan export, reconcile the sources before changing operations.",
            "Đề nghị phụ trách tuyến xem bốn đơn đã xác nhận trễ nếu cần xử lý ngay. Phần kiểm tra chỉ dựa trên 12/18 đơn có số đo, không quy sáu đơn còn lại cho tuyến. Nếu xác nhận giao hàng hoặc dấu thời gian không khớp tệp xuất, đối chiếu các nguồn trước khi đổi cách vận hành.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Which item belongs in the reproducibility appendix rather than only the brief?",
    "Mục nào cần nằm trong phụ lục chạy lại, không chỉ trong bản đề xuất?",
  ),
  [
    b(
      "The runnable command, pinned input fingerprints and result of an independent rerun.",
      "Lệnh chạy được, mã băm đầu vào đã chốt và kết quả lần chạy độc lập.",
    ),
    b(
      "An assertion that missing scans were late.",
      "Khẳng định đơn thiếu quét là giao trễ.",
    ),
    b(
      "A screenshot of an unlabelled percentage with no count.",
      "Ảnh chụp một tỷ lệ không nhãn, không có số đếm.",
    ),
  ],
  { correct: 0, minutes: 44 },
);
