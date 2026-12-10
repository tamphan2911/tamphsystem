import { baLesson, reading, t } from "./model";

export const enterpriseDesign = [
  baLesson({
    key: "connect-popit-gaps-to-a-common-target",
    title: t(
      "Find gaps in people, organisation, process and information",
      "Tìm phần còn thiếu về con người, tổ chức, quy trình và thông tin",
    ),
    minutes: 25,
    concept: t(
      "POPIT considers four connected views of a change: People; Organisation; Processes; and Information and Technology. The same symptom may have causes in more than one view. A shortfall is not yet a diagnosis: distinguish what you directly observed from why you think it happened. The four views help expose dependencies, not rank solutions.",
      "POPIT nhìn một thay đổi từ bốn phía: con người; cách tổ chức; quy trình; và thông tin, công nghệ. Cùng một trục trặc có thể có nguyên nhân ở nhiều phía. Thấy thiếu một điều chưa có nghĩa biết vì sao thiếu. Hãy tách điều đã quan sát khỏi cách giải thích của mình. Bốn góc nhìn giúp tìm các phần liên quan, không dùng để xếp hạng phương án.",
    ),
    method: t(
      "Write one target and list the current evidence in each relevant view. For each gap, name the capability missing, an owner who can address it, and evidence that would show it closed. If a new screen will not change staffing authority or a manual step, record that dependency explicitly.",
      "Viết một đích chung rồi liệt kê bằng chứng hiện có ở mỗi phía liên quan. Với từng khoảng cách, nêu việc chưa làm được, ai có thể xử lý và bằng chứng nào cho thấy đã khắc phục. Nếu đổi màn hình không làm thay đổi quyền bố trí người hay bước làm tay, ghi rõ điều đó.",
    ),
    reading: reading(
      "BCS Foundation syllabus, §8.1–8.2: Gap analysis and POPIT",
      "https://www.bcs.org/media/e3fllbw3/ba-foundation-syllabus.pdf#page=23",
      t(
        "Use with Paul et al., ch. 8, Use of POPIT in gap analysis. For each row below, ask who could close the gap.",
        "Đọc cùng mục Use of POPIT in gap analysis ở chương 8 của Paul và cộng sự. Với từng dòng, chỉ ra ai có thể khắc phục.",
      ),
    ),
    worked: t(
      "Target: every evening shift can accept a complete claim and preserve an auditable document check. **People:** only day staff have learned the procedure; check evening staff can use a test record. **Organisation:** evening staff cannot appoint a backup reviewer; agree who assigns duty. **Process:** the receiver never confirms acceptance; add and test an acknowledgement step. **Information/technology:** the approval log lacks a claim key; check that a notice can be joined to the original claim without guessing. Buying a form fixes none of these automatically.",
      "Đích: ca tối tiếp nhận được hồ sơ đủ và còn bằng chứng đã kiểm chứng từ. **Con người:** chỉ ca ngày đã được tập; cho nhân viên ca tối thử với hồ sơ mẫu. **Tổ chức:** ca tối không có quyền chỉ định người xét thay; thống nhất ai phân công. **Quy trình:** bên nhận chưa xác nhận đã nhận; bổ sung bước xác nhận rồi thử. **Thông tin, công nghệ:** sổ duyệt thiếu mã hồ sơ; kiểm xem có thể ghép thông báo với hồ sơ gốc mà không phải đoán không. Mua biểu mẫu mới không tự giải quyết các phần này.",
    ),
    variation: t(
      "If the claim key already exists and evening staff do not know where to find it, observe them locating the key before proposing a new database field.",
      "Nếu mã đã có nhưng ca tối không biết xem ở đâu, quan sát họ tìm mã trước khi đề xuất thêm trường vào cơ sở dữ liệu.",
    ),
    practice: [
      t(
        "All staff know the refund policy. Only the absent manager can nominate a replacement approver. Identify the main gap and evidence that a fix works.",
        "Mọi người đều biết quy định hoàn tiền. Chỉ quản lý đang nghỉ mới có quyền chỉ định người duyệt thay. Nêu phần thiếu chính và cách biết đã khắc phục.",
      ),
      t(
        "This is primarily an organisation gap in delegated authority. Check for an approved delegation and an actual test case accepted under it. A training attendance list is not sufficient.",
        "Đây chủ yếu là điểm thiếu về phân quyền trong tổ chức. Kiểm quyết định ủy quyền đã duyệt và thử một tình huống được chấp nhận theo quyền đó. Danh sách dự tập huấn chưa đủ.",
      ),
    ],
    check: [
      t(
        "Which change addresses a missing common record key?",
        "Cách nào xử lý việc thiếu mã chung để ghép bản ghi?",
      ),
      t(
        "Store the same claim ID in the two relevant systems and test the match.",
        "Ghi cùng mã hồ sơ trong hai hệ thống liên quan rồi thử ghép.",
      ),
      t(
        "Change the job title of the reviewer.",
        "Đổi chức danh của người xét.",
      ),
      t(
        "Publish the current staff duty roster.",
        "Công bố lịch trực hiện tại.",
      ),
    ],
  }),
  baLesson({
    key: "prove-a-handoff-with-a-decision-table",
    title: t(
      "Make handoff conditions testable with a decision table",
      "Viết bảng quyết định để kiểm được điều kiện bàn giao",
    ),
    minutes: 25,
    concept: t(
      "A decision table maps combinations of conditions to actions. A process diagram tells when a decision is made; the table states what happens for each relevant combination. Tables expose missing paths and conflicting rules. Collapse combinations only when they truly have the same action and evidence.",
      "Bảng quyết định cho biết mỗi tổ hợp điều kiện sẽ dẫn đến việc gì. Sơ đồ quy trình cho biết quyết định ở bước nào; bảng nêu cách xử lý theo từng trường hợp. Bảng giúp tìm nhánh còn thiếu và quy tắc mâu thuẫn. Chỉ gộp các trường hợp nếu thật sự cùng cách xử lý và cùng bằng chứng.",
    ),
    method: t(
      "List the conditions the receiver can observe. Separate unknown from No if the distinction changes the action. Give each row one next state and one owner. Test rows at the limit of the rule and when evidence arrives late. Agree which row wins if conditions overlap.",
      "Liệt kê điều kiện bên nhận có thể kiểm tra. Nếu chưa biết và không đạt phải xử lý khác nhau, ghi thành hai giá trị. Mỗi dòng cần có trạng thái tiếp theo và người phụ trách. Thử cả trường hợp sát ngưỡng và khi bằng chứng đến muộn. Nếu hai dòng cùng áp dụng, thống nhất dòng nào ưu tiên.",
    ),
    worked: t(
      "| Documents | Reviewer receipt | Next state | Owner |\n| --- | --- | --- | --- |\n| Missing | Any | Awaiting claimant | Intake |\n| Complete | Not received | Awaiting review receipt | Intake |\n| Complete | Received | Ready to review | Review |\n\nA complete packet in the shared inbox does not become ‘Ready to review’ until the receipt names that claim. If the document result is unknown, hold for verification rather than merging it into ‘Missing’ and contacting the claimant unnecessarily.",
      "| Chứng từ | Nhóm xét xác nhận đã nhận | Trạng thái tiếp theo | Phụ trách |\n| --- | --- | --- | --- |\n| Thiếu | Có hay không đều như nhau | Chờ người nộp | Tiếp nhận |\n| Đủ | Chưa | Chờ nhóm xét xác nhận | Tiếp nhận |\n| Đủ | Có | Sẵn sàng xét | Nhóm xét |\n\nBộ chứng từ đủ trong hộp thư chung chưa được ghi ‘Sẵn sàng xét’ nếu chưa có xác nhận theo mã. Nếu chưa kiểm tra đủ hay thiếu, giữ lại để kiểm, đừng gộp vào ‘Thiếu’ rồi yêu cầu người nộp bổ sung oan.",
    ),
    variation: t(
      "If a receipt arrives and its claim ID is absent, treat the receipt for this claim as not established. Record the unmatched message separately and reconcile it; do not drop the claim.",
      "Nếu có xác nhận nhưng thiếu mã, chưa thể coi hồ sơ này đã được nhận. Ghi riêng thư không ghép được để đối chiếu; đừng bỏ hồ sơ khỏi danh sách.",
    ),
    practice: [
      t(
        "Add a row for documents complete but their check was signed by a trainee without authority. Give the action and the owner.",
        "Thêm dòng cho hồ sơ đủ giấy tờ nhưng người tập sự không có thẩm quyền đã ký kiểm. Ghi cách xử lý và người phụ trách.",
      ),
      t(
        "Keep the claim at ‘Awaiting authorized verification’ with Intake owning reassignment. After a qualified person verifies it, reevaluate the reviewer receipt rather than marking the claim ready in advance.",
        "Giữ hồ sơ ở ‘Chờ người có thẩm quyền kiểm’; tiếp nhận bố trí lại người kiểm. Sau khi người đủ thẩm quyền kiểm xong mới xét đến xác nhận bàn giao, không đánh dấu sẵn sàng trước.",
      ),
    ],
    check: [
      t(
        "Should ‘not checked’ share a row with ‘checked and missing’ if staff must act differently?",
        "Có nên gộp ‘chưa kiểm’ với ‘đã kiểm và thiếu’ nếu nhân viên sẽ xử lý khác nhau không?",
      ),
      t(
        "No. Keep separate rows with the action for each.",
        "Không. Tách dòng và ghi cách xử lý tương ứng.",
      ),
      t("Yes, because neither has passed.", "Có, vì cả hai đều chưa đạt."),
      t(
        "Yes, if they occur in the same department.",
        "Có, nếu xảy ra ở cùng một phòng.",
      ),
    ],
  }),
];

export const enterpriseRehearsal = baLesson({
  key: "pilot-a-disruption-without-abandoning-control",
  title: t(
    "Rehearse exceptions before adopting the target process",
    "Diễn tập ngoại lệ trước khi áp dụng quy trình mới",
  ),
  minutes: 31,
  workshop: true,
  concept: t(
    "A scenario is a defined set of conditions and expected outcomes. A process can pass common cases and still fail when a backup reviewer is absent, a handoff is repeated, or demand peaks. Predeclare acceptance criteria and a pause rule. A rehearsal is not evidence that the production rate will be identical.",
    "Kịch bản nêu rõ điều kiện và kết quả phải đạt. Quy trình có thể chạy tốt ở hồ sơ thông thường nhưng trục trặc khi không có người thay, hồ sơ chuyển lặp hoặc gặp cao điểm. Thống nhất trước tiêu chí chấp nhận và khi nào phải tạm dừng. Diễn tập không chứng minh tỷ lệ thực tế sẽ y như vậy.",
  ),
  worked: t(
    "| Scenario | Check | Observed | Decision |\n| --- | --- | --- | --- |\n| Ordinary arrival | At most 40 min; signed check retained | 36 min; signed | Eligible |\n| Month-end surge | Same criteria | 43 min; signed | Revise staffing |\n| Reviewer unavailable | Hold safely, recorded owner | Held; no owner | Pause expansion |\n\nAn ordinary case passes. Month-end misses the speed target by three minutes; review capacity may need shifting. The unavailable-reviewer case breaches a mandatory traceability rule. Do not average those results into a pass. Assign the duty manager to resolve the owner gap, repeat all three tests, then request permission for a bounded pilot.",
    "| Kịch bản | Điều cần kiểm | Kết quả | Quyết định |\n| --- | --- | --- | --- |\n| Ngày thường | Tối đa 40 phút; còn xác nhận kiểm | 36 phút; có ký | Đạt |\n| Dồn hồ sơ cuối tháng | Cùng tiêu chí | 43 phút; có ký | Xem lại lịch trực |\n| Không có người xét | Giữ an toàn, ghi người phụ trách | Đã giữ; thiếu người phụ trách | Dừng mở rộng |\n\nNgày thường đạt. Cuối tháng chậm hơn mục tiêu ba phút; có thể cần điều chuyển người xét. Tình huống thiếu người xét vi phạm quy tắc bắt buộc về khả năng truy lại trách nhiệm. Không lấy trung bình rồi kết luận đạt. Giao quản lý ca bổ sung cách ghi người phụ trách, chạy lại cả ba kiểm thử rồi mới xin thử ở phạm vi hẹp.",
  ),
  method: t(
    "Make a row per scenario with precondition, expected elapsed time or state, mandatory control, observed result and next action. Include an ordinary case and failures with different corrective actions. Verify that resubmitting a handoff does not create an extra claim or payment, then sign off only when every mandatory check passes.",
    "Mỗi kịch bản ghi điều kiện ban đầu, thời gian hoặc trạng thái cần đạt, bước kiểm bắt buộc, kết quả thấy được và việc sẽ làm tiếp. Có cả trường hợp thường lẫn lỗi cần cách xử lý khác nhau. Thử chuyển lại hồ sơ để chắc không sinh thêm hồ sơ hay lệnh chi. Chỉ xác nhận đạt khi mọi bước kiểm bắt buộc đều đạt.",
  ),
  variation: t(
    "If the plan logs the right owner but two retries yield two payout instructions, the duplicate-payment guardrail still fails. Test repeat arrival explicitly; a normal run does not reveal that problem.",
    "Nếu ghi đúng người phụ trách nhưng gửi lại hai lần sinh hai lệnh chi, giới hạn ngăn chi trùng vẫn không đạt. Phải thử nhận lặp; chạy một lần thường không lộ lỗi này.",
  ),
  practice: [
    t(
      "A pilot requires one confirmation per claim, an owner for holds and notice in at most 45 minutes. A retry took 32 minutes but sent two confirmations; a held case had an owner; a normal case took 48 minutes. Record a disposition and one retest per failure.",
      "Đợt thử yêu cầu mỗi hồ sơ chỉ có một xác nhận, trường hợp tạm giữ có người phụ trách và thông báo trong 45 phút. Hồ sơ gửi lại mất 32 phút nhưng gửi hai xác nhận; hồ sơ tạm giữ có người phụ trách; hồ sơ thường mất 48 phút. Ghi quyết định và một lần thử lại cho từng lỗi.",
    ),
    t(
      "Pause expansion: the retry violates the one-confirmation rule and the ordinary case misses the time limit by three minutes. After correcting duplicate handling, rerun two receipts of the same record and check for one notice. After changing the schedule, rerun a comparable ordinary case and check the clock from receipt to notice.",
      "Chưa mở rộng: hồ sơ gửi lại vi phạm quy tắc một xác nhận; hồ sơ thường chậm ba phút. Sửa cách xử lý lặp rồi gửi cùng hồ sơ hai lần, kiểm chỉ có một thông báo. Sau khi đổi lịch, chạy lại trường hợp thường tương đương rồi đo từ tiếp nhận đến thông báo.",
    ),
  ],
  check: [
    t(
      "Every normal run is fast, but the outage scenario loses the accountable owner. What decision is supported?",
      "Mọi lần chạy thường đều nhanh, nhưng khi có sự cố lại không tìm được người chịu trách nhiệm. Nên quyết định thế nào?",
    ),
    t(
      "Pause adoption, fix ownership in the exception and retest.",
      "Tạm dừng áp dụng, làm rõ người phụ trách ngoại lệ rồi thử lại.",
    ),
    t(
      "Proceed because average time is low.",
      "Áp dụng vì thời gian trung bình thấp.",
    ),
    t(
      "Ignore the outage because it is not the ordinary path.",
      "Bỏ qua sự cố vì không thuộc luồng thường.",
    ),
  ],
});
