import { baLesson, chapter, t } from "./model";

export const validationTests = [
  baLesson({
    key: "gather-a-package-that-can-be-reviewed-by-role",
    title: t(
      "Assemble a requirements package for decisions, not storage",
      "Lập bộ yêu cầu để người có trách nhiệm ra quyết định",
    ),
    minutes: 27,
    concept: t(
      "A requirements package is a coherent set of artifacts presented for a specific decision. It can include the problem and scope, requirements catalog, domain and behavior models, acceptance examples, and open decisions. A package is not necessarily one document. Each audience needs enough to judge the same version without wading through unrelated records.",
      "Bộ yêu cầu là nhóm tài liệu nhất quán dùng để chốt một việc cụ thể. Có thể gồm vấn đề, phạm vi, danh mục yêu cầu, mô hình dữ liệu và hành vi, ví dụ nghiệm thu và việc còn chưa chốt. Không nhất thiết dồn vào một tệp. Mỗi bên cần thấy đủ căn cứ để xét cùng phiên bản, không phải tìm qua nhiều tài liệu không liên quan.",
    ),
    method: t(
      "Name the decision, owner, date and exact versions in a short manifest. Put agreed facts ahead of open items. Give each open item a question and a role, not only a status. Keep source evidence referenced rather than copying every record. Before review, make sure reviewer permissions match the artifacts they need.",
      "Ghi quyết định, người có quyền, ngày và đúng phiên bản trong mục lục ngắn. Đặt phần đã thống nhất trước phần còn mở. Với mỗi mục chưa chốt, ghi câu hỏi và người xử lý, không chỉ nhãn trạng thái. Dẫn nguồn chứ không chép mọi bản ghi. Trước buổi xem, kiểm người xem có quyền mở đúng tài liệu cần dùng.",
    ),
    worked: t(
      "The Finance owner receives memo DS-5 v2 asking whether to authorise independent review for cross-campus claims. It links to policy v4, requirement R-17 v3, the role map, and acceptance cases covering authorised and unauthorised reviewers. Open item Q-4 asks who can act when the backup is unavailable. The draft does not ask for sign-off on all training content. Operations gets the same exact rule version but a different summary of affected shifts.",
      "Người phụ trách tài chính nhận đề nghị DS-5 v2 xin chốt duyệt độc lập cho hồ sơ khác cơ sở. Hồ sơ dẫn quy định v4, R-17 v3, sơ đồ vai trò và ca nghiệm thu cho người có quyền lẫn không có quyền. Mục Q-4 còn hỏi ai thay khi người dự phòng vắng. Tài liệu không xin duyệt hết phần tập huấn. Vận hành xem cùng phiên bản quy tắc, kèm bản tóm tắt các ca trực bị tác động.",
    ),
    variation: t(
      "A high-level summary may replace detail for informational readers, but it may not replace the exact statement and evidence for the decision owner. Keep the relationship between summary and source visible.",
      "Người chỉ cần biết có thể xem tóm tắt, nhưng người có quyền chốt phải thấy đúng nội dung và căn cứ. Giữ đường nối từ tóm tắt về nguồn.",
    ),
    practice: [
      t(
        "Testing has R-17 v2, Operations has v3, and the signed memo approves v2 only. What do you send for the next review?",
        "Nhóm kiểm có R-17 v2, vận hành có v3, giấy ký chỉ duyệt v2. Gửi gì cho buổi xem kế tiếp?",
      ),
      t(
        "Send the effective v2 with its signed decision, the proposed v3 and a visible comparison, plus impacted tests and an explicit decision request. Do not relabel the old signature. After approval, circulate the exact new package version.",
        "Gửi v2 đang hiệu lực cùng quyết định đã ký, v3 còn đề xuất và bảng điểm khác, kèm ca kiểm chịu tác động và câu cần chốt. Không đổi nhãn chữ ký cũ. Sau khi duyệt, gửi đúng phiên bản bộ mới.",
      ),
    ],
    check: [
      t(
        "Which item makes a review package actionable?",
        "Phần nào giúp người xem biết cần làm gì với bộ tài liệu?",
      ),
      t(
        "An explicit decision request linked to the relevant versions and owner.",
        "Câu xin quyết định gắn đúng phiên bản và người có quyền.",
      ),
      t(
        "A large archive of every file ever produced.",
        "Kho chứa mọi tệp từng tạo.",
      ),
      t(
        "A generic ‘needs review’ label only.",
        "Chỉ nhãn ‘cần xem’ chung chung.",
      ),
    ],
  }),
  baLesson({
    key: "turn-a-business-rule-into-boundary-and-negative-tests",
    title: t(
      "Write ordinary, boundary and negative acceptance cases",
      "Viết ca nghiệm thu thường, sát ngưỡng và không đủ điều kiện",
    ),
    minutes: 31,
    concept: t(
      "An acceptance scenario applies an agreed requirement to specific conditions and records observable expected results. Boundary tests cover where a rule changes. Negative tests check that a prohibited action does not occur or that recovery works. A positive demo alone does not exercise a boundary or blocked path.",
      "Ca nghiệm thu áp một yêu cầu đã chốt vào điều kiện cụ thể rồi ghi kết quả quan sát được. Ca biên thử đúng nơi quy tắc đổi. Ca không đủ điều kiện kiểm thao tác cấm có bị chặn hoặc có sửa lỗi được không. Diễn thành công một ca thường không thử được ngưỡng hay tuyến bị chặn.",
    ),
    method: t(
      "For a comparison threshold, test below, exactly at, and above; keep other conditions fixed. Add a conflicting eligibility case and say which condition takes precedence. State inputs, initial state, trigger, expected transition and expected absence where relevant. Use the exact requirement version and the affected role.",
      "Với quy tắc so ngưỡng, thử dưới, đúng và trên, giữ các điều kiện khác. Thêm ca đủ tiền nhưng không đủ tư cách, nêu điều kiện nào xét trước. Ghi đầu vào, trạng thái đầu, mốc kích hoạt, bước chuyển mong đợi và điều không được xảy ra. Dẫn đúng phiên bản yêu cầu và vai trò chịu tác động.",
    ),
    worked: t(
      "| Case | Amount, VND | Eligibility | Expected path |\n| --- | ---: | --- | --- |\n| A1 | 349,999 | Eligible | Standard reviewer |\n| A2 | 350,000 | Eligible | Second reviewer required |\n| A3 | 350,001 | Eligible | Second reviewer required |\n| A4 | 350,001 | Unknown | Hold; no release |\n\nThis tests ‘at least 350,000’ only for eligible cases. A4 verifies the eligibility hold even though the amount meets the escalation rule. If any hold still starts release, the negative test fails and the requirement is not satisfied.",
      "| Ca | Số tiền, đồng | Điều kiện | Luồng cần có |\n| --- | ---: | --- | --- |\n| A1 | 349.999 | Đủ | Xét thường |\n| A2 | 350.000 | Đủ | Cần người xét thứ hai |\n| A3 | 350.001 | Đủ | Cần người xét thứ hai |\n| A4 | 350.001 | Chưa rõ | Tạm giữ; không chuyển chi |\n\nBảng kiểm quy tắc ‘từ 350.000’ chỉ cho hồ sơ đủ điều kiện. A4 kiểm chặn khi chưa rõ dù tiền đạt ngưỡng. Nếu ca giữ vẫn chuyển chi, chưa đạt yêu cầu.",
    ),
    variation: t(
      "For an event-triggered deadline, the boundary is a time and may involve holidays, a cutoff zone or a paused clock. Test the event just before and after the actual boundary, not an arbitrary pair of calendar dates.",
      "Với hạn tính từ sự kiện, ranh giới là thời điểm và có thể liên quan ngày nghỉ, múi giờ chốt hay khoảng dừng. Thử ngay trước và sau mốc thật, không lấy hai ngày tùy ý.",
    ),
    practice: [
      t(
        "A document can be reused only by the authorised representative of an open claim. Give an ordinary case and two negative cases with expected behavior.",
        "Chỉ người đại diện được phép của hồ sơ đang mở mới dùng lại chứng từ. Viết một ca thường và hai ca bị chặn, có kết quả cần thấy.",
      ),
      t(
        "An authorised representative on an open claim links the existing document without creating a new document ID. An unrelated user cannot link it; an authorised representative on a closed claim also cannot link it. Neither negative case should disclose restricted document contents.",
        "Người đại diện được phép gắn chứng từ cũ vào hồ sơ mở mà không sinh mã chứng từ mới. Người không liên quan không gắn được; người có quyền nhưng hồ sơ đã đóng cũng không gắn được. Hai ca bị chặn không được lộ nội dung chứng từ hạn chế.",
      ),
    ],
    check: [
      t(
        "Which test distinguishes an inclusive from a strict threshold?",
        "Ca nào phân biệt ngưỡng có gồm giá trị bằng và ngưỡng nghiêm ngặt?",
      ),
      t(
        "An otherwise eligible case exactly at the cutoff.",
        "Hồ sơ đủ điều kiện ở đúng ngưỡng.",
      ),
      t(
        "Any invalid case at an unrelated amount.",
        "Ca sai bất kỳ ở mức tiền không liên quan.",
      ),
      t("Reading the name of the amount column.", "Đọc tên cột số tiền."),
    ],
  }),
  baLesson({
    key: "validate-expected-benefits-with-appropriate-stakeholders",
    title: t(
      "Validate the expected benefit with the people affected",
      "Xác nhận giá trị mong đợi với người chịu ảnh hưởng",
    ),
    minutes: 25,
    concept: t(
      "Stakeholder validation tests whether the specified outcome benefits the right people and remains consistent with business objectives. A proposal can help one role while shifting effort or harm to another. Approval and evaluation use different evidence: one records authority; the other checks whether the value and guardrails make sense.",
      "Xác nhận với các bên kiểm xem kết quả mô tả có ích cho đúng người và còn phù hợp mục tiêu nghiệp vụ không. Một đề xuất có thể giúp một nhóm nhưng đẩy việc hoặc hệ quả xấu sang nhóm khác. Phê duyệt và đánh giá không dùng cùng bằng chứng: một bên ghi quyền quyết, bên kia kiểm giá trị và giới hạn có phù hợp không.",
    ),
    method: t(
      "Trace each outcome back to the consuming role and decision. Show mock or observed examples including at least one failure. Confirm whose work changes, whether progress is visible and which signals warrant a pause. Agree a measurable outcome and a guardrail; keep a caveat about samples or forecasts.",
      "Nối kết quả với vai trò dùng nó và quyết định họ cần ra. Cho xem ví dụ mô phỏng hoặc quan sát, có ít nhất một ca hỏng. Hỏi công của ai thay đổi, có thấy tiến triển không và dấu hiệu nào cần dừng. Chốt kết quả đo được và điều kiện không được vi phạm; ghi giới hạn mẫu hoặc dự báo.",
    ),
    reading: chapter(
      12,
      "Requirements validation",
      t(
        "Use the case to distinguish a benefit to staff from an outcome for claimants.",
        "Dùng ví dụ để tách lợi ích cho nhân viên khỏi kết quả cho người nộp.",
      ),
      [
        48,
        "Validate Requirements and Designs",
        t(
          "Identify whose needs must corroborate the predicted value.",
          "Xác định nhu cầu của ai phải phù hợp với lợi ích dự kiến.",
        ),
      ],
    ),
    worked: t(
      "Finance validates that one queue reduces duplicate processing, but claimants still cannot distinguish received, held and paid cases. The proposed simplification helps staff; it does not resolve the claimant's status question. Keep the common queue, revise status language and check whether people take the right next action. Track repeat inquiries among comparable cases and preserve independent approval as a separate guardrail.",
      "Tài chính xác nhận một hàng chờ giúp tránh xử lý trùng, nhưng người nộp vẫn không phân biệt đã nhận, tạm giữ và đã chi. Gộp hàng có ích cho nhân viên, chưa giải câu hỏi trạng thái. Giữ hàng chung, sửa cách hiện trạng thái và thử xem người dùng chọn đúng bước tiếp theo không. Theo dõi lượt hỏi lại trên ca tương đương và giữ duyệt độc lập làm giới hạn riêng.",
    ),
    variation: t(
      "If urgent cases become faster but ordinary cases get much slower, validate the distribution across roles before relying on a single overall average. The release may need a separate cap on delays for ordinary cases.",
      "Nếu hồ sơ khẩn nhanh lên nhưng hồ sơ thường chậm rõ, kiểm kết quả theo nhóm trước khi dựa vào một số trung bình. Có thể cần mức trần chờ riêng cho hồ sơ thường.",
    ),
    practice: [
      t(
        "A shorter form reduces typing time but more applicants omit proof. Name a benefit measure, a guardrail and who should validate the compromise.",
        "Biểu mẫu ngắn giảm thời gian gõ nhưng nhiều người quên chứng từ hơn. Nêu chỉ số lợi ích, giới hạn và ai phải xác nhận đánh đổi.",
      ),
      t(
        "Measure completion time under comparable tasks. Track the share of otherwise eligible submissions missing proof. Consult claimants and reviewers about consequences, then have the authorised service owner agree thresholds before a release decision.",
        "Đo thời gian hoàn thành với đề tương đương. Theo dõi tỷ lệ hồ sơ đủ các điều kiện khác nhưng thiếu giấy. Hỏi người nộp và người xét về hậu quả rồi để người có quyền chốt ngưỡng trước khi quyết áp dụng.",
      ),
    ],
    check: [
      t(
        "A shorter task helps Intake, but applicants cannot tell whether their case was received. What has been validated?",
        "Việc ngắn hơn có ích cho tiếp nhận nhưng người nộp không biết hồ sơ đã nhận chưa. Đã xác nhận được gì?",
      ),
      t(
        "Evidence for one role's benefit, not the claimant outcome.",
        "Có căn cứ về lợi ích một vai trò, chưa đạt kết quả cho người nộp.",
      ),
      t(
        "That every stakeholder objective has been met.",
        "Mọi mục tiêu các bên đều đã đạt.",
      ),
      t(
        "That the final implementation is approved.",
        "Bản triển khai cuối đã được duyệt.",
      ),
    ],
  }),
];
