import type { ReadingPractice } from "../reading-structure";
import { t } from "./model";

type Check = readonly [slug: string, practice: ReadingPractice];
type Unit = {
  label: ReturnType<typeof t>;
  reading: ReturnType<typeof t>;
  focus: ReturnType<typeof t>;
  first: Check;
  second: Check;
};

export const baAudit = {
  profession: {
    label: t("Needs and decision authority", "Nhu cầu và quyền quyết định"),
    reading: t("The systems analyst and stakeholder evidence", "Vai trò của chuyên viên phân tích hệ thống"),
    focus: t("Mark the passage about identifying stakeholders. At the end of the reading, name one task that informs a decision and one decision that belongs to the sponsor, not the analyst.", "Đánh dấu đoạn nói về xác định các bên liên quan. Sau khi đọc, nêu một việc giúp chuẩn bị căn cứ ra quyết định và một quyết định thuộc về người bảo trợ, không phải chuyên viên phân tích."),
    first: ["need-value-and-solution", [
      t("At a clinic, 28 of 100 appointment requests need a second phone call because the first one did not confirm a time. Staff propose a chatbot. Write a need without naming a solution and specify one measure and two possible designs.", "Tại một phòng khám, 28 trong 100 yêu cầu đặt lịch phải gọi lại vì lần đầu chưa chốt được giờ. Nhân viên đề xuất chatbot. Viết nhu cầu mà không nêu sẵn giải pháp, rồi đưa ra một chỉ tiêu và hai thiết kế có thể thử."),
      t("The need is to confirm a usable appointment time on first contact more often. Measure repeat calls for unconfirmed times per 100 eligible requests. A shared slot view and a structured callback queue are two alternatives; compare against 28 per 100 without treating tool adoption as success.", "Nhu cầu là tăng số yêu cầu chốt được giờ hẹn phù hợp ngay lần liên hệ đầu. Đo số cuộc gọi lại vì chưa xác nhận giờ trên 100 yêu cầu đủ điều kiện. Có thể thử bảng giờ trống dùng chung hoặc hàng đợi gọi lại có quy tắc; đối chiếu với mức 28 trên 100, không lấy số người dùng công cụ làm kết quả."),
    ]],
    second: ["roles-and-decision-rights", [
      t("An operations lead knows when workers can change an appointment. The clinical policy owner authorizes exceptions; the sponsor signs funding. Who confirms the current rule, who approves a new exception, and who approves the budget?", "Quản lý vận hành biết lúc nào nhân viên có thể đổi lịch. Người phụ trách quy định chuyên môn có quyền duyệt ngoại lệ; người bảo trợ ký duyệt kinh phí. Ai xác nhận cách đang làm, ai duyệt ngoại lệ mới và ai duyệt ngân sách?"),
      t("Confirm current practice with the operations lead and staff evidence. The clinical policy owner approves the policy exception; the sponsor approves funding. Neither a budget signature nor a description of routine practice amends the policy.", "Đối chiếu cách đang làm với quản lý vận hành và bằng chứng từ nhân viên. Người phụ trách quy định chuyên môn duyệt ngoại lệ; người bảo trợ duyệt kinh phí. Việc ký ngân sách hay mô tả cách đang làm không tự thay đổi quy định."),
    ]],
  },
  enterprise: {
    label: t("Operations and target state", "Hiện trạng vận hành và kết quả đích"),
    reading: t("Documenting a current process", "Mô tả quy trình hiện tại"),
    focus: t("Compare a list with a decision diagram. For the course workflow, mark the start, a branch and the end before measuring time.", "So cách mô tả bằng danh sách và sơ đồ quyết định. Với quy trình trong bài, đánh dấu điểm bắt đầu, một nhánh và điểm kết thúc trước khi đo thời gian."),
    first: ["capability-process-and-event", [
      t("A library can lend equipment by reservation or walk-in. An item request arrives at 09:00, is checked for 6 minutes at 09:24, and pickup is confirmed at 09:42. Name the capability and calculate elapsed time and measured staff effort.", "Thư viện có thể cho mượn thiết bị qua đặt chỗ hoặc đến trực tiếp. Yêu cầu đến lúc 09:00, được kiểm tra trong 6 phút từ 09:24 và xác nhận nhận đồ lúc 09:42. Nêu năng lực, tổng thời gian từ đầu đến cuối và thời gian làm việc đã đo."),
      t("The capability is lending equipment; the reservation workflow is one way to exercise it. Receipt to pickup confirmation takes 42 minutes. Only six minutes of staff work were measured, so the two measures must not be reported as equivalent.", "Năng lực là cho mượn thiết bị; quy trình đặt chỗ là một cách thực hiện. Từ lúc nhận yêu cầu đến xác nhận nhận đồ là 42 phút. Chỉ đo được sáu phút thao tác của nhân viên, nên không được coi hai số là một."),
    ]],
    second: ["target-state-and-gap", [
      t("A service resolves 72 of 90 eligible cases within two days, against a target of 90%. Express the gap using the same denominator. Would buying a scanner by itself prove that the gap closed?", "Một dịch vụ giải quyết 72 trong 90 hồ sơ đủ điều kiện trong hai ngày, so với mục tiêu 90%. Tính khoảng cách với cùng mẫu số. Chỉ mua máy quét có chứng minh khoảng cách đã khép lại không?"),
      t("The baseline is 80%; the gap is ten percentage points, or nine more on-time cases out of 90. A scanner is a possible design, not an outcome. Re-measure timely resolution under the same cutoff and check for more corrections.", "Mức gốc là 80%, thiếu mười điểm phần trăm, tương ứng cần thêm chín hồ sơ đúng hạn trên 90 hồ sơ. Máy quét là một phương án, không phải kết quả. Đo lại tỷ lệ hoàn tất đúng hạn với cùng mốc và kiểm tra số hồ sơ phải sửa."),
    ]],
  },
  feasibility: {
    label: t("Feasibility and appraisal", "Tính khả thi và thẩm định"),
    reading: t("Preliminary analysis and feasibility", "Phân tích sơ bộ và tính khả thi"),
    focus: t("Identify the different feasibility questions in the passage. The course then adds a dated cash schedule: value today does not remove a funding shortfall before benefits arrive.", "Chỉ ra các câu hỏi khác nhau về tính khả thi trong đoạn trích. Bài học sẽ bổ sung lịch dòng tiền: giá trị hiện tại dương không xóa thiếu hụt vốn trước khi nhận được lợi ích."),
    first: ["feasibility-and-option-screening", [
      t("Three options have expected benefits of 30, 55 and 70 million VND. The last needs five trained staff; only four are available and the minimum may not be relaxed. The second has not demonstrated data export, which is also mandatory. Which is a feasible comparator if the first passes all screens?", "Ba phương án có lợi ích dự kiến 30, 55 và 70 triệu đồng. Phương án cuối cần năm nhân viên đã đào tạo nhưng chỉ có bốn người, không được hạ điều kiện. Phương án hai chưa chứng minh xuất được dữ liệu, cũng là điều kiện bắt buộc. Nếu phương án đầu đạt mọi điều kiện, chọn phương án nào làm mốc so khả thi?"),
      t("Use the first. The third fails staffing; the second is pending evidence, not a demonstrated pass. Do not rank either as ready based on benefits alone; record the export test needed before reconsidering the second.", "Dùng phương án đầu. Phương án ba không đủ nhân sự; phương án hai chưa đủ bằng chứng chứ chưa đạt. Không xếp hai phương án đó vào nhóm sẵn sàng chỉ vì lợi ích cao; nêu phép thử xuất dữ liệu cần làm trước khi xét lại phương án hai."),
    ]],
    second: ["relevant-cash-flows-and-risk", [
      t("Relative to keeping the current system, an option costs 100 million VND today and saves 60 million at the end of each of the next two years. At 10% per year, calculate NPV and explain why a starting cash limit of 90 million is a separate issue.", "So với giữ hệ thống hiện tại, phương án tốn 100 triệu đồng hôm nay và tiết kiệm 60 triệu cuối mỗi năm trong hai năm tới. Tính NPV với lãi suất chiết khấu 10% mỗi năm và giải thích vì sao hạn mức tiền ban đầu 90 triệu là vấn đề khác."),
      t("NPV is −100 + 60/1.10 + 60/1.10² ≈ 4.13 million VND. The initial outlay still exceeds available cash by 10 million. Without funding or rescheduling the outlay, a positive NPV does not make the option immediately feasible.", "NPV bằng −100 + 60/1,10 + 60/1,10² ≈ 4,13 triệu đồng. Khoản chi đầu kỳ vẫn vượt tiền có sẵn 10 triệu. Nếu chưa có nguồn tài trợ hoặc chưa dời được lịch chi thì NPV dương không làm phương án khả thi ngay."),
    ]],
  },
  planning: {
    label: t("Planning and delivery", "Lập kế hoạch và triển khai"),
    reading: t("Lifecycle stages and adaptive delivery", "Các giai đoạn phát triển và cách triển khai thích ứng"),
    focus: t("Classify each example by when people learn and when they must commit. Do not assume an adaptive team can skip a mandatory approval.", "Phân loại từng cách làm theo thời điểm thu được phản hồi và thời điểm phải chốt. Không suy ra nhóm làm thích ứng có thể bỏ bước phê duyệt bắt buộc."),
    first: ["analysis-plan-and-evidence", [
      t("A pilot decision is due Friday. You can obtain system logs Tuesday and meet staff Wednesday, but only staff can confirm whether two statuses share a meaning. Put three analysis activities in order and give a condition for deferring the decision.", "Quyết định thử nghiệm đến hạn thứ Sáu. Có nhật ký hệ thống vào thứ Ba và gặp nhân viên thứ Tư, nhưng chỉ nhân viên mới xác nhận hai trạng thái có cùng nghĩa hay không. Sắp xếp ba việc phân tích và nêu điều kiện phải hoãn quyết định."),
      t("Extract and profile the logs Tuesday; confirm status definitions and examples Wednesday; reconcile counts using the agreed mapping before Friday. If the required states still cannot be distinguished and affect the go/no-go threshold, record the gap and defer or narrow the decision.", "Trích và xem sơ bộ nhật ký thứ Ba; xác nhận định nghĩa trạng thái cùng các ví dụ thứ Tư; đối chiếu số đếm theo cách phân loại đã thống nhất trước thứ Sáu. Nếu vẫn không phân biệt được trạng thái và điều đó ảnh hưởng ngưỡng quyết định, ghi rõ thiếu sót rồi hoãn hoặc thu hẹp phạm vi quyết định."),
    ]],
    second: ["lifecycle-and-governance", [
      t("A support team wants weekly trials of wording; a contractual retention rule must be approved before any real records are used. Where does iteration help, and what should stay gated?", "Nhóm hỗ trợ muốn thử cách diễn đạt hằng tuần; quy tắc lưu trữ theo hợp đồng phải được duyệt trước khi dùng hồ sơ thật. Phần nào nên lặp để cải thiện, phần nào phải chờ duyệt?"),
      t("Test wording in successive rounds on synthetic records; revisions are cheap and reversible. Treat approval of the retention rule and authorization to handle real records as explicit gates. Fast feedback does not confer authority to change that condition.", "Thử cách diễn đạt qua nhiều vòng bằng hồ sơ giả lập; sửa phần này ít tốn kém và có thể quay lại. Phải có mốc phê duyệt quy tắc lưu trữ và cấp quyền dùng hồ sơ thật. Nhận phản hồi nhanh không tạo quyền đổi điều kiện đó."),
    ]],
  },
  "change-control": {
    label: t("Baselines and change control", "Bản chuẩn và kiểm soát thay đổi"),
    reading: t("Document approval and implementing change", "Duyệt tài liệu và đưa thay đổi vào sử dụng"),
    focus: t("Distinguish version history from an approved baseline. Use the reading's implementation passage to check what happens after a proposal is authorized.", "Phân biệt lịch sử phiên bản với bản chuẩn đã duyệt. Dùng đoạn về triển khai để kiểm tra còn việc gì sau khi đề xuất được chấp thuận."),
    first: ["baseline-version-and-trace", [
      t("REQ-07 v2 is approved; v3 is a draft that changes the notice deadline from two days to one. Test N-09 passed against v2. What does N-09 still prove, and which links should be inspected?", "REQ-07 v2 đã duyệt; v3 là bản dự thảo rút hạn thông báo từ hai ngày xuống một. Ca thử N-09 đạt với v2. N-09 còn chứng minh được gì và phải xem những liên kết nào?"),
      t("The passed result remains evidence for the approved two-day rule, not the one-day wording. Trace back to the source and authority for the deadline; trace forward to notices, operating instructions, scheduler and affected boundary tests. Keep v3 out of the baseline until approval.", "Kết quả đạt vẫn là bằng chứng cho quy tắc hai ngày đã duyệt, không chứng minh hạn một ngày. Truy về căn cứ và người có thẩm quyền đặt hạn; truy tới thông báo, hướng dẫn vận hành, lịch xử lý và các ca sát hạn. Chưa đưa v3 vào bản chuẩn khi chưa duyệt."),
    ]],
    second: ["impact-assessment-and-approval", [
      t("A routing exception for evening claims is approved Monday, effective Thursday. On Tuesday, a branch still follows the old rule. Is it necessarily noncompliant? What would you check Thursday?", "Ngoại lệ phân tuyến hồ sơ buổi tối được duyệt thứ Hai, có hiệu lực thứ Năm. Thứ Ba chi nhánh vẫn theo quy tắc cũ. Có chắc đã làm sai không? Thứ Năm cần kiểm tra gì?"),
      t("Not necessarily: approval and effective date are separate. Thursday, confirm the deployed version, scope and time, check one eligible and one ineligible request, and verify staff know how to report a misroute. The approval record alone is not proof of rollout.", "Chưa chắc: ngày duyệt và ngày hiệu lực khác nhau. Thứ Năm, xác nhận phiên bản đang chạy, phạm vi, thời điểm áp dụng; thử một hồ sơ đủ và một hồ sơ không đủ điều kiện; kiểm tra nhân viên biết cách báo ca chuyển nhầm. Có hồ sơ duyệt chưa chứng minh đã triển khai."),
    ]],
  },
  elicitation: {
    label: t("Elicitation and evidence", "Khai thác yêu cầu và bằng chứng"),
    reading: t("Analyst evidence and joint design", "Bằng chứng phân tích và thiết kế cùng người dùng"),
    focus: t("Note which people the analyst consults and what the design session can reveal. Use direct observation or independent records to verify claims about actual work.", "Ghi ai được chuyên viên phân tích tham vấn và buổi thiết kế chung giúp biết gì. Dùng quan sát trực tiếp hoặc hồ sơ độc lập để kiểm tra nhận định về thao tác thực tế."),
    first: ["elicitation-method-and-coverage", [
      t("An online survey reaches 180 daytime workers but no overnight staff. You need to know which step creates night-shift rework and how often it happens. Choose a collection sequence and a suitable denominator.", "Khảo sát trực tuyến tiếp cận 180 nhân viên ca ngày nhưng không có ai làm ca đêm. Bạn cần biết bước nào gây làm lại trong ca đêm và việc đó thường đến mức nào. Chọn trình tự thu thập và mẫu số phù hợp."),
      t("Observe and interview a range of overnight staff to identify the step. Then count verified rework cases among all eligible overnight cases under a defined window and report missing records. Daytime survey responses alone establish neither the night process nor its rework rate.", "Quan sát và phỏng vấn các nhóm ca đêm khác nhau để xác định bước gây làm lại. Sau đó đếm ca làm lại đã kiểm được trên toàn bộ hồ sơ ca đêm đủ điều kiện trong khoảng thời gian xác định và báo số còn thiếu dữ liệu. Khảo sát ca ngày không đủ để biết quy trình hoặc tỷ lệ làm lại của ca đêm."),
    ]],
    second: ["confirming-evidence-and-disagreements", [
      t("Staff say approvals occur before dispatch. The system shows a later timestamp, but it records upload, not necessarily the signature. Is this contradiction confirmed? What evidence would distinguish the two explanations?", "Nhân viên nói phê duyệt có trước lúc gửi. Hệ thống ghi thời điểm muộn hơn, nhưng đó là lúc tải tệp lên, chưa chắc là lúc ký. Đã xác nhận mâu thuẫn chưa? Cần bằng chứng nào để phân biệt hai cách giải thích?"),
      t("Not yet: signature time and upload time may differ. Match a dated signed record and the dispatch log using the same case identifier. If signature time is unavailable, label ordering unverified rather than editing the interview record to match the upload.", "Chưa: thời điểm ký và tải tệp có thể khác nhau. Ghép chứng từ có giờ ký với nhật ký gửi theo cùng mã hồ sơ. Nếu không có giờ ký thì ghi chưa xác minh được thứ tự, không sửa biên bản phỏng vấn chỉ để khớp giờ tải."),
    ]],
  },
  prototyping: {
    label: t("Prototypes and existing systems", "Nguyên mẫu và hệ thống đang dùng"),
    reading: t("Working models, feedback and iteration", "Mô hình thử, phản hồi và cải tiến"),
    focus: t("Identify what a working model can demonstrate and what still requires a test with realistic users, constraints or data.", "Nêu mô hình thử có thể chứng minh điều gì và phần nào còn cần thử với người dùng, ràng buộc hoặc dữ liệu sát thực tế."),
    first: ["prototype-fidelity-and-claims", [
      t("Six participants find a renewal date in a paper mock-up. The team wants to claim that a screen-reader user can complete renewal independently. What did the paper test establish, and what is the next smallest useful test?", "Sáu người tìm được ngày gia hạn trên nguyên mẫu giấy. Nhóm muốn kết luận người dùng trình đọc màn hình có thể tự gia hạn. Thử trên giấy cho biết gì, và phép thử bổ sung nhỏ nhất có ích là gì?"),
      t("The paper trial gives evidence about finding the date for those participants. Use an interactive form with actual labels, focus order and error messages; have screen-reader users perform a stated renewal task without help. Measure completion and record blockers, rather than counting only clicks.", "Bản giấy cho biết nhóm tham gia có tìm được ngày hay không. Dùng biểu mẫu tương tác có nhãn, thứ tự lấy nét và thông báo lỗi thật; cho người dùng trình đọc màn hình tự làm nhiệm vụ gia hạn cụ thể. Đo hoàn thành và ghi trở ngại, không chỉ đếm lượt bấm."),
    ]],
    second: ["legacy-behavior-and-pilot", [
      t("An old system rounds values before applying a limit. Approved policy uses unrounded values. A shadow pilot produces three mismatches near the threshold. Which behavior should govern review, and does the pilot authorize a switch?", "Hệ thống cũ làm tròn trước khi so ngưỡng, trong khi quy định đã duyệt dùng số chưa làm tròn. Chạy thử song song thấy ba ca sai khác sát ngưỡng. Căn cứ nào chi phối việc xem xét? Kết quả thử có cho phép chuyển hệ thống không?"),
      t("Use the approved policy as the intended rule and legacy output as evidence of current behavior. Reconcile the three cases against unrounded inputs with the policy owner and apply the pilot's stop or release criteria. Shadow testing does not authorize replacement.", "Dùng quy định đã duyệt làm mức cần đáp ứng; kết quả hệ thống cũ chỉ cho biết cách đang vận hành. Cùng người phụ trách quy định đối chiếu ba ca với số chưa làm tròn và áp tiêu chí dừng hay cho triển khai đã định. Chạy thử song song chưa cấp quyền thay hệ thống."),
    ]],
  },
  validation: {
    label: t("Models and acceptance evidence", "Mô hình và bằng chứng nghiệm thu"),
    reading: t("Requirements, design and levels of testing", "Yêu cầu, thiết kế và các cấp kiểm thử"),
    focus: t("Identify what each testing level observes. Compare the textbook's testing sequence with this course's requirement review, real-user acceptance and independent release authorization.", "Xác định mỗi cấp kiểm thử quan sát điều gì. So trình tự trong sách với việc rà yêu cầu, nghiệm thu cùng người dùng và cấp quyền phát hành độc lập trong khóa học."),
    first: ["models-and-testable-rules", [
      t("The decision table allows release only when reviewer ID differs from requester ID. The workflow attempts release before reviewer entry, and the data model has no reviewer field. Identify one conflict and write one boundary test.", "Bảng quyết định chỉ cho phát hành khi mã người duyệt khác mã người yêu cầu. Quy trình phát hành khi chưa nhập người duyệt, và mô hình dữ liệu không có trường người duyệt. Chỉ ra một điểm không nhất quán và viết một ca thử sát điều kiện."),
      t("The rule depends on a value that cannot yet be recorded or checked in the proposed flow. Add the data and move the decision after reviewer entry. Test a reviewer ID equal to requester ID: no release and an explicit pending or rejected status under the agreed rule.", "Quy tắc cần một giá trị mà luồng đề xuất chưa ghi hoặc kiểm tra được. Bổ sung dữ liệu và đặt quyết định sau lúc nhập người duyệt. Thử hai mã trùng nhau: không phát hành, ghi trạng thái chờ hoặc từ chối theo quy tắc đã thống nhất."),
    ]],
    second: ["verification-validation-and-release", [
      t("A requirement says receipts appear within ten seconds. All twenty scripted tests pass, but field staff need a receipt after offline capture, and the scripts covered only online use. Which claim is justified, and what evidence is missing?", "Yêu cầu nói biên nhận hiển thị trong mười giây. Hai mươi ca thử đều đạt, nhưng nhân viên hiện trường cần biên nhận sau khi ghi ngoại tuyến, còn ca thử chỉ chạy trực tuyến. Kết luận nào có căn cứ và còn thiếu bằng chứng gì?"),
      t("The implementation met the measured online criterion in the tested conditions. It is not yet established that the requirement or solution meets the offline need. Confirm what starts the ten-second clock, test representative offline and recovery cases, and record any remaining release restriction.", "Bản đã thử đạt tiêu chí trực tuyến trong điều kiện đo. Chưa xác nhận yêu cầu hay giải pháp đáp ứng nhu cầu ngoại tuyến. Thống nhất mốc bắt đầu tính mười giây, thử ca mất mạng và phục hồi sát thực tế, rồi ghi các giới hạn phát hành còn lại."),
    ]],
  },
} as const satisfies Record<string, Unit>;

export type BAAuditUnit = keyof typeof baAudit;
export const baAuditDownload = (key: BAAuditUnit) => `/course-materials/further-reading/ba-bourgeois-${key}.pdf`;

export const baOpeningCheck = {
  profession: [
    t("A manager says ‘buy a faster scanner.’ Is that a need, requirement or proposed solution? What should be documented first?", "Quản lý nói “mua máy quét nhanh hơn”. Đó là nhu cầu, yêu cầu hay giải pháp đề xuất? Trước hết cần ghi lại điều gì?"),
    t("It is a proposed solution. Document the observable problem, who experiences it, and the result that would indicate improvement before selecting equipment.", "Đó là giải pháp đề xuất. Trước khi chọn thiết bị, ghi vấn đề quan sát được, ai gặp vấn đề và kết quả nào cho thấy công việc đã được cải thiện."),
  ],
  enterprise: [
    t("Verification gets one minute faster, but the queue at dispatch grows by ten minutes for the same cases. Does this establish a faster overall process?", "Xác minh nhanh hơn một phút nhưng cùng những hồ sơ đó phải chờ gửi thêm mười phút. Có thể kết luận toàn bộ quy trình nhanh hơn không?"),
    t("No. If everything else is unchanged, end-to-end time rises by nine minutes. Measure both steps under the same start and end conditions.", "Không. Nếu phần còn lại không đổi, thời gian từ đầu đến cuối tăng chín phút. Đo cả hai khâu với cùng mốc bắt đầu và kết thúc."),
  ],
  feasibility: [
    t("A lower-cost option cannot keep a mandatory audit trail. Should a high benefit score be allowed to compensate for that failure?", "Một phương án ít tốn kém nhưng không lưu được dấu vết kiểm tra bắt buộc. Có nên dùng điểm lợi ích cao để bù điểm này không?"),
    t("No. Exclude it from the feasible comparison unless it can be repaired and retested. Scores trade off preferences only after non-negotiable requirements are met.", "Không. Loại khỏi nhóm khả thi trừ khi có thể sửa rồi kiểm tra lại. Chỉ đánh đổi giữa các tiêu chí ưu tiên sau khi đáp ứng điều kiện bắt buộc."),
  ],
  planning: [
    t("A team plans five stakeholder interviews before a go/no-go meeting. What makes the work package complete besides conducting the interviews?", "Nhóm dự kiến phỏng vấn năm người trước cuộc họp quyết định có tiếp tục hay không. Ngoài việc phỏng vấn xong, cần gì để coi gói công việc đã hoàn thành?"),
    t("The package needs a usable output: records checked with the sources, a synthesis that answers the decision question and an explicit list of limitations or unresolved points.", "Gói công việc cần đầu ra dùng được: biên bản đã đối chiếu với người cung cấp, bản tổng hợp trả lời câu hỏi cần quyết định và danh sách rõ các giới hạn hoặc điểm chưa giải quyết."),
  ],
  "change-control": [
    t("A draft policy is the newest file in a shared folder. Can testing treat it as the approved baseline just because it is newer?", "Bản dự thảo mới nhất nằm trong thư mục chung. Kiểm thử có được coi đó là bản chuẩn đã duyệt chỉ vì tệp mới hơn không?"),
    t("No. Check the approval record and effective version first. Use the draft for proposed-change testing only, and label those results separately.", "Không. Kiểm tra hồ sơ phê duyệt và phiên bản có hiệu lực trước. Nếu thử thay đổi dự kiến bằng bản dự thảo, đánh dấu riêng kết quả."),
  ],
  elicitation: [
    t("Two dashboards show the same count because both use the same export. Does agreement count as independent confirmation?", "Hai bảng theo dõi cho cùng số đếm vì dùng chung tệp trích xuất. Sự trùng khớp đó có phải xác nhận độc lập không?"),
    t("No. Either can reproduce a shared omission. Check a distinct source that captures the event, or observe a sample directly.", "Không. Cả hai có thể lặp lại cùng thiếu sót. Đối chiếu với nguồn khác có ghi sự kiện hoặc quan sát trực tiếp một mẫu."),
  ],
  prototyping: [
    t("A sketch lets users navigate a renewal screen. Can the same test establish that a real renewal is recorded only once?", "Người dùng tìm được đường đi trên bản phác màn hình gia hạn. Phép thử đó có chứng minh một lần gia hạn thật chỉ được ghi một lần không?"),
    t("No. The sketch tests navigation. Use a working version with persisted records and repeated submissions to test duplicates.", "Không. Bản phác chỉ kiểm cách điều hướng. Muốn kiểm bản trùng, cần bản chạy được có lưu hồ sơ và ca gửi lại."),
  ],
  validation: [
    t("One ordinary transaction passed. What evidence must you add before claiming that a cutoff rule works?", "Một giao dịch thông thường đã đạt. Cần thêm bằng chứng gì trước khi khẳng định quy tắc ngưỡng hoạt động đúng?"),
    t("Test values just below, exactly at and just above the cutoff against the approved version. State expected and observed outcomes and mark any missing check as untested.", "Thử các giá trị ngay dưới, đúng bằng và ngay trên ngưỡng theo phiên bản đã duyệt. Ghi kết quả mong đợi và thực tế; ca còn thiếu phải ghi là chưa thử."),
  ],
} as const satisfies Record<BAAuditUnit, ReadingPractice>;
