import { baLesson, reading, t } from "./model";

export const enterpriseFlow = [
  baLesson({
    key: "map-suppliers-inputs-and-service-results",
    title: t(
      "Set the process boundary with SIPOC",
      "Dùng SIPOC để xác định ranh giới quy trình",
    ),
    minutes: 23,
    concept: t(
      "SIPOC names suppliers, inputs, the process, outputs and customers. It is a high-level boundary map, not a sequence of every task. A supplier provides something the process needs; a customer uses a result. Both can be internal teams. Specify the result before deciding which handoff events to include.",
      "SIPOC giúp ghi rõ ai cung cấp đầu vào, quy trình làm gì, tạo ra kết quả nào và ai dùng kết quả đó. Đây là sơ đồ ranh giới ở mức tổng quát, không phải bản kê từng thao tác. Bên cung cấp hay bên nhận đều có thể là nhóm trong cùng đơn vị. Xác định kết quả trước rồi mới chọn các mốc bàn giao cần đưa vào.",
    ),
    method: t(
      "Start with the recipient and the output they can use. Name a start event and an end event that can be observed. Trace backward to required inputs and their owners. Note an output sent to a second customer separately rather than silently extending the end event.",
      "Bắt đầu từ người nhận và kết quả họ có thể dùng. Đặt mốc bắt đầu, mốc kết thúc sao cho có thể quan sát hoặc kiểm tra. Lần ngược về đầu vào bắt buộc và người cung cấp. Nếu có thêm kết quả gửi cho nhóm khác, ghi riêng; đừng tự kéo dài quy trình mà không nói rõ.",
    ),
    reading: reading(
      "BCS Practitioner: Modelling Business Processes, §2.1",
      "https://www.bcs.org/media/2wwjhe2r/ba-practitioner-modelling-business-processes-syllabus.pdf#page=4",
      t(
        "Pair this with Paul et al., ch. 7, An extended SIPOC view of the enterprise. In the case below, identify the customer for each output.",
        "Đọc cùng mục An extended SIPOC view of the enterprise, chương 7 của Paul và cộng sự. Khi xem ví dụ, chỉ ra ai dùng mỗi kết quả.",
      ),
    ),
    worked: t(
      "| Supplier | Input | Process boundary | Output | Customer |\n| --- | --- | --- | --- | --- |\n| Claimant | Claim and proof of payment | Claim received → decision notice delivered | Decision and reason | Claimant |\n| Finance policy team | Approved rules | Same start and end | Approved amount and claim ID | Payment team |\n\nA status of ‘approved’ in the review log is not the same event as delivery of the notice. If the question is payment timeliness, add a separate view from approval to confirmed payment. Do not report the shorter decision interval as payment time.",
      "| Bên cung cấp | Đầu vào | Ranh giới | Đầu ra | Người dùng |\n| --- | --- | --- | --- | --- |\n| Người nộp | Đề nghị và chứng từ chi | Nhận hồ sơ → gửi thông báo đến người nộp | Quyết định và lý do | Người nộp |\n| Nhóm chính sách tài chính | Quy định đã duyệt | Cùng mốc đầu và cuối | Số tiền được duyệt và mã hồ sơ | Nhóm chi tiền |\n\nDòng ‘đã duyệt’ trong sổ xét không chứng minh thông báo đã đến. Nếu cần biết chi tiền đúng hạn hay không, vẽ riêng đoạn từ lúc duyệt đến lúc xác nhận đã chi. Không lấy thời gian xét hồ sơ để báo thời gian chi tiền.",
    ),
    variation: t(
      "If someone needs to know whether notices bounce, measure that within the decision-notice service. Bank reconciliation is outside this boundary even if it is important to Finance.",
      "Nếu cần kiểm tra thư bị trả lại, hãy đo trong phạm vi gửi thông báo. Đối soát sao kê ngân hàng vẫn nằm ngoài ranh giới này, dù rất quan trọng với tài chính.",
    ),
    practice: [
      t(
        "A travel advance is requested, approved, then credited to a bank account. The service manager must report how long students waited for funds. Name the end event, one output and its recipient.",
        "Đề nghị tạm ứng được nộp, duyệt rồi chuyển vào tài khoản. Quản lý phải báo sinh viên chờ nhận tiền bao lâu. Nêu mốc kết thúc, một đầu ra và người nhận.",
      ),
      t(
        "End at confirmed credit, not at approval. The credited funds are an output used by the student. Specify the confirmation source, such as a settled-transfer record matched to the request.",
        "Kết thúc ở lúc xác nhận tiền đã vào tài khoản, không phải lúc duyệt. Tiền vào tài khoản là đầu ra dành cho sinh viên. Ghi nguồn xác nhận, chẳng hạn bản ghi chuyển tiền đã hoàn tất, khớp với mã đề nghị.",
      ),
    ],
    check: [
      t(
        "Who is the customer of a transferred payout instruction that staff must act on?",
        "Ai là bên nhận đầu ra của lệnh chi mà một nhóm phải xử lý tiếp?",
      ),
      t("The team that executes the payment.", "Nhóm thực hiện chi tiền."),
      t("The team that designed the claim form.", "Nhóm thiết kế biểu mẫu."),
      t(
        "The vendor that supplied the form software.",
        "Nhà cung cấp phần mềm làm biểu mẫu.",
      ),
    ],
  }),
  baLesson({
    key: "map-events-and-responsibility-in-swimlanes",
    title: t(
      "Draw a swimlane process with named outcomes",
      "Vẽ luồng xử lý theo từng vai trò, có kết quả rõ ràng",
    ),
    minutes: 27,
    concept: t(
      "A process model distinguishes events (something that happens), tasks (work performed), and routing decisions (which path applies). A swimlane groups tasks by performer. An arrow between two roles shows a handoff, but it does not by itself identify the information transferred or prove that the receiver accepted it.",
      "Sơ đồ quy trình tách sự kiện đã xảy ra, công việc cần làm và điểm rẽ nhánh theo điều kiện. Mỗi làn gom phần việc của một vai trò. Mũi tên đi qua hai làn cho biết có bàn giao, nhưng chưa nói bàn giao dữ liệu gì hay bên nhận đã nhận được chưa.",
    ),
    method: t(
      "Draw the main path first. Write tasks as verb plus object. Label both exits from each yes/no decision. At each lane crossing, record the record key, the item passed and how receipt is confirmed. Give exceptions an end state or explicit return path so they cannot silently vanish.",
      "Vẽ luồng thông thường trước. Viết việc bằng động từ kèm đối tượng. Ghi điều kiện lên cả hai nhánh có/không. Mỗi lần chuyển làn, ghi mã bản ghi, thông tin được gửi và cách biết bên kia đã nhận. Với ngoại lệ, phải có mốc kết thúc hoặc đường quay lại rõ ràng để hồ sơ không biến mất giữa chừng.",
    ),
    worked: t(
      "1. **Claimant:** submits claim R-24.\n2. **Intake:** checks required documents. Missing documents → request correction with claim ID and keep status ‘Awaiting claimant’; complete → send claim ID and evidence to Review.\n3. **Reviewer:** confirms receipt by recording time against R-24, then records ‘Approved’ or ‘Declined’ with a reason.\n4. **Intake:** delivers the decision and logs delivery.\n\nThe accepted review entry marks the handoff end; the notice marks the service end. Keeping them separate makes it possible to detect an approved claim that never reached the claimant.",
      "1. **Người nộp:** gửi hồ sơ R-24.\n2. **Tiếp nhận:** kiểm chứng từ bắt buộc. Thiếu → gửi yêu cầu bổ sung kèm mã hồ sơ, để trạng thái ‘Chờ người nộp’; đủ → chuyển mã hồ sơ và chứng từ sang nhóm xét.\n3. **Xét duyệt:** ghi giờ nhận theo mã R-24, rồi lưu ‘Đã duyệt’ hoặc ‘Không duyệt’ kèm lý do.\n4. **Tiếp nhận:** gửi quyết định và lưu bằng chứng gửi thành công.\n\nBản ghi xác nhận nhận hồ sơ là cuối bước bàn giao; thông báo mới là cuối dịch vụ. Tách hai mốc giúp tìm trường hợp đã duyệt nhưng người nộp chưa nhận tin.",
    ),
    variation: t(
      "An email auto-reply proves only that the inbox received a message. It does not prove the reviewer matched that attachment to R-24. Use a receipt event that refers to the claim ID.",
      "Email trả lời tự động chỉ cho biết hộp thư đã nhận thư, chưa chứng minh người xét ghép đúng chứng từ vào R-24. Dùng mốc xác nhận có kèm mã hồ sơ.",
    ),
    practice: [
      t(
        "Add a branch for an unreadable attachment discovered by Review. Name the returning record and the state pending replacement.",
        "Thêm nhánh khi người xét gặp tệp đính kèm không đọc được. Ghi mã được chuyển lại và trạng thái trong lúc chờ thay tệp.",
      ),
      t(
        "Review sends the original claim ID and unreadable file reference to Intake. Intake requests a replacement and keeps the same claim in ‘Awaiting claimant’. Receipt of a replacement returns it to verification without creating a second claim.",
        "Nhóm xét trả lại mã hồ sơ gốc và ghi rõ tệp không đọc được. Tiếp nhận yêu cầu tệp thay thế, vẫn để hồ sơ cũ ở trạng thái ‘Chờ người nộp’. Khi nhận tệp thay, quay lại bước kiểm, không mở hồ sơ mới.",
      ),
    ],
    check: [
      t(
        "Which record distinguishes ‘sent to Review’ from ‘accepted by Review’?",
        "Bản ghi nào giúp phân biệt ‘đã chuyển nhóm xét’ với ‘nhóm xét đã nhận’?",
      ),
      t(
        "A reviewer receipt tied to the original claim ID.",
        "Xác nhận của người xét có kèm mã hồ sơ gốc.",
      ),
      t("The intake date alone.", "Chỉ ngày tiếp nhận."),
      t("The email vendor's name.", "Tên nhà cung cấp email."),
    ],
  }),
  baLesson({
    key: "choose-the-right-gateway",
    title: t(
      "Model exclusive choices and parallel checks",
      "Vẽ nhánh chọn một và các bước kiểm tra song song",
    ),
    minutes: 25,
    concept: t(
      "An exclusive split takes exactly one available route. A parallel split starts every outgoing route; a parallel join waits for every incoming route started by that split. These are different business rules, not interchangeable drawing styles. Write the branch conditions and the rule for moving on before drawing symbols.",
      "Ở điểm rẽ loại trừ, mỗi hồ sơ chỉ đi một nhánh. Ở điểm tách song song, tất cả nhánh đều được thực hiện; điểm nhập song song chờ các nhánh đó hoàn tất. Đây là hai quy tắc khác nhau, không phải hai cách vẽ tùy ý. Viết điều kiện đi từng nhánh và điều kiện sang bước sau trước khi chọn ký hiệu.",
    ),
    method: t(
      "For each fork, ask: for one claim can both routes apply? For each merge, ask: do we need one result or all results? Walk through a normal, a missing-result, and a conflicting-result case. If two results must be positive, distinguish waiting for the result from testing whether it passed.",
      "Với chỗ tách nhánh, hỏi một hồ sơ có thể đi cả hai nhánh không. Với chỗ nhập nhánh, hỏi cần một kết quả hay tất cả. Thử lần lượt hồ sơ bình thường, hồ sơ thiếu kết quả và hồ sơ có hai kết quả không cùng đạt. Nếu cần cả hai kết quả đạt, tách việc chờ có kết quả khỏi việc kiểm tra kết quả đạt hay không.",
    ),
    reading: reading(
      "OMG BPMN 2.0, §§10.5.2 and 10.5.4: Exclusive and Parallel Gateways",
      "https://www.omg.org/spec/BPMN/2.0/PDF#page=320",
      t(
        "Use the Exclusive Gateway and Parallel Gateway subsections to check the routing and join in the worked example.",
        "Đọc hai mục Exclusive Gateway và Parallel Gateway để đối chiếu quy tắc tách và nhập nhánh trong ví dụ.",
      ),
    ),
    worked: t(
      "Intake classifies a claim as document complete or incomplete; those are exclusive routes. For a complete claim, Document Review and Duplicate Check can work at the same time. The first needs 12 minutes and the second 8 if they start together. Both reports are ready after 12 minutes, not 20. Payment can begin only when both reports are present **and** both passed. If Duplicate Check fails at minute 8, do not pay even when the other report arrives at minute 12.",
      "Tiếp nhận phân hồ sơ thành đủ hoặc thiếu chứng từ; mỗi hồ sơ chỉ thuộc một nhánh. Hồ sơ đủ chuyển sang kiểm chứng từ và kiểm trùng, hai nhóm làm đồng thời. Nếu cùng bắt đầu, một nhóm cần 12 phút, nhóm kia cần 8 phút; sau 12 phút mới có cả hai kết quả, không phải sau 20 phút. Chỉ chuyển chi khi **đã có cả hai kết quả và cả hai đều đạt**. Nếu kiểm trùng báo không đạt ở phút thứ 8, đến phút 12 cũng không được chi.",
    ),
    variation: t(
      "If small claims never need a duplicate check under an approved rule, a shared join that always waits for that result will strand them. Model the route selection before the check, then model what each route requires to advance.",
      "Nếu quy định đã duyệt cho phép hồ sơ nhỏ không cần kiểm trùng, điểm nhập luôn chờ kết quả kiểm trùng sẽ giữ hồ sơ nhỏ mãi. Vẽ chỗ chọn tuyến trước, rồi ghi điều kiện đi tiếp phù hợp trên từng tuyến.",
    ),
    practice: [
      t(
        "Two required checks start together and take 7 and 11 minutes. The 11-minute check passes; the 7-minute check returns ‘manual review’. Give the join time and next state.",
        "Hai bước kiểm bắt buộc cùng bắt đầu, mất 7 và 11 phút. Bước 11 phút đạt; bước 7 phút báo ‘xét thủ công’. Nêu lúc đủ kết quả và trạng thái tiếp theo.",
      ),
      t(
        "At minute 11 both results exist. Send to manual review rather than paying; a completed check is not automatically a passed one.",
        "Phút 11 đã đủ kết quả. Chuyển sang xét thủ công, không chi tiền. Có kết quả kiểm chưa đồng nghĩa đã đạt.",
      ),
    ],
    check: [
      t(
        "A claim requires both independent checks. One is still pending. What can move forward?",
        "Hồ sơ cần hai kết quả kiểm độc lập; một kết quả còn chờ. Có được chuyển chi không?",
      ),
      t(
        "No; wait for both outcomes and apply the acceptance rule.",
        "Không; chờ đủ hai kết quả rồi áp dụng quy tắc chấp nhận.",
      ),
      t(
        "Yes; use the result that arrived first.",
        "Có; dùng kết quả đến trước.",
      ),
      t(
        "Yes if the median processing time is under target.",
        "Có nếu thời gian xử lý trung vị thấp hơn mục tiêu.",
      ),
    ],
  }),
  baLesson({
    key: "reconcile-queue-stock-and-flow",
    title: t(
      "Locate a bottleneck using arrivals, departures and backlog",
      "Tìm điểm nghẽn từ số hồ sơ vào, ra và tồn",
    ),
    minutes: 24,
    concept: t(
      "A backlog is a stock measured at a particular time; arrivals and departures are flows measured over an interval. For a stable scope, closing backlog equals opening backlog plus arrivals minus all exits. Departures include withdrawals if they remove work. A queue growing for several days signals an imbalance; a single busy day does not establish the cause.",
      "Hồ sơ tồn là số đang chờ tại một thời điểm; hồ sơ vào và ra là số đếm trong một khoảng thời gian. Với phạm vi không đổi, tồn cuối bằng tồn đầu cộng số vào trừ mọi hồ sơ đã ra khỏi hàng chờ. Hồ sơ rút cũng phải trừ nếu không còn chờ. Tồn tăng nhiều ngày cho thấy mất cân đối, nhưng một ngày đông chưa đủ để kết luận nguyên nhân.",
    ),
    method: t(
      "Pick a queue, count arrived and accepted records by the same case key, and distinguish review completions from other exits. Check the balance before trying to explain a change. Compare intervals with similar staffing and demand mix; hold the observation window fixed when testing a new release rule.",
      "Chọn một hàng chờ, đếm hồ sơ đến và hồ sơ ra theo cùng mã, rồi tách việc xét xong khỏi lý do rời hàng khác. Đối chiếu tồn trước khi giải thích vì sao tăng. Khi thử cách chuyển mới, giữ khung quan sát giống nhau và so các đợt có nhân lực, loại hồ sơ tương đối tương đồng.",
    ),
    worked: t(
      "| Review queue | Claims |\n| --- | ---: |\n| Opening | 16 |\n| Newly accepted | 28 |\n| Reviewed | 21 |\n| Withdrawn | 2 |\n\nExpected closing is 16 + 28 − 21 − 2 = 21. The queue grew by 5, not 7. If the report says 24, reconcile three records before claiming the review team had a throughput problem. Look for transfers still counted in both queues or exits timestamped in the next window.",
      "| Hàng chờ xét duyệt | Số hồ sơ |\n| --- | ---: |\n| Tồn đầu | 16 |\n| Mới nhận vào hàng | 28 |\n| Đã xét xong | 21 |\n| Đã rút hồ sơ | 2 |\n\nTồn cuối dự kiến là 16 + 28 − 21 − 2 = 21. Hàng chờ tăng 5, không phải 7. Nếu báo cáo ghi 24, đối chiếu ba hồ sơ chênh trước khi kết luận nhóm xét xử lý chậm. Kiểm tra hồ sơ bàn giao còn nằm ở cả hai hàng hoặc giờ ghi rời hàng đã sang kỳ kế tiếp.",
    ),
    variation: t(
      "Intake accepted only 12 claims the next day and Review finished 20. A falling backlog is consistent with lower arrivals. It does not by itself prove higher staff productivity.",
      "Ngày sau, tiếp nhận chỉ chuyển 12 hồ sơ và nhóm xét hoàn thành 20. Tồn giảm có thể chỉ vì ít hồ sơ mới hơn, không tự chứng minh năng suất nhân viên đã tăng.",
    ),
    practice: [
      t(
        "A help queue opens with 12 tickets, receives 23, closes 18 and loses 4 to cancellation. The dashboard closes at 15. State the discrepancy and one record to check.",
        "Hàng hỗ trợ có 12 phiếu đầu kỳ, nhận 23, giải quyết 18, hủy 4. Bảng theo dõi báo còn 15. Tính chênh và nêu một loại bản ghi cần kiểm.",
      ),
      t(
        "Expected closing is 13. The report is two too high. Check cancellation events against their ticket IDs and cutoff time before assuming the count of resolved tickets is wrong.",
        "Tồn đúng theo phép đối chiếu là 13; báo cáo cao hơn 2. Kiểm bản ghi hủy theo mã phiếu và thời điểm chốt trước khi cho rằng số đã giải quyết bị sai.",
      ),
    ],
    check: [
      t(
        "Opening 6, arrivals 11, reviewed 9, withdrawn 1. What is closing backlog?",
        "Tồn đầu 6, nhận mới 11, xét xong 9, rút 1. Tồn cuối bao nhiêu?",
      ),
      t("7 claims.", "7 hồ sơ."),
      t("8 claims.", "8 hồ sơ."),
      t("17 claims.", "17 hồ sơ."),
    ],
  }),
  baLesson({
    key: "keep-open-claims-visible-at-the-cutoff",
    title: t(
      "Keep open cases in service-level reporting",
      "Không bỏ sót hồ sơ còn mở khi đo đúng hạn",
    ),
    minutes: 26,
    concept: t(
      "A closed-case average says how long completed work took, not how long everyone waited. Slow open cases can be absent from that average. When the service target is an upper time limit, define an eligible arrival cohort and distinguish late open cases from open cases whose due time has not arrived.",
      "Trung bình trên hồ sơ đã đóng cho biết các hồ sơ đó mất bao lâu, không nói được tất cả người nộp đã chờ bao lâu. Hồ sơ chậm còn mở có thể bị bỏ khỏi số trung bình. Khi mục tiêu đặt giới hạn thời gian, chốt nhóm hồ sơ theo lúc đến rồi tách hồ sơ còn mở đã quá hạn khỏi hồ sơ vẫn còn thời gian xử lý.",
    ),
    method: t(
      "Choose one cutoff and record due time for every eligible claim. For claims whose deadline has passed, count both on-time outcomes and misses, even when the miss is still open. Show not-yet-due cases separately. Report the numerator, denominator and clock definition.",
      "Dùng một thời điểm chốt và ghi hạn cho từng hồ sơ đủ điều kiện. Với hồ sơ đã đến hạn, đếm số đúng hạn và số trễ, kể cả hồ sơ trễ vẫn còn mở. Báo riêng số chưa đến hạn. Ghi tử số, mẫu số và cách tính giờ.",
    ),
    worked: t(
      "At cutoff there are 20 eligible claims. Of 16 due, 12 were completed on time, 1 completed late and 3 are still open past the deadline. The matured-cohort rate is 12/16 = 75%. Reporting 12/13 ≈ 92% removes the three overdue open cases; reporting 12/20 = 60% treats four not-yet-due cases as failures. Report the four pending separately.",
      "Lúc chốt có 20 hồ sơ đủ điều kiện. Trong 16 hồ sơ đã đến hạn, 12 xong đúng hạn, 1 xong trễ và 3 vẫn mở dù đã quá hạn. Tỷ lệ đúng hạn là 12/16 = 75%. Báo 12/13 ≈ 92% sẽ bỏ qua ba hồ sơ mở đã quá hạn; báo 12/20 = 60% lại tính bốn hồ sơ chưa đến hạn như thể đã trễ. Ghi riêng bốn hồ sơ đang chờ này.",
    ),
    variation: t(
      "If the clock pauses only while waiting for a claimant's missing documents, log the start and end of that pause. Do not subtract time spent waiting for an internal reviewer.",
      "Nếu quy định chỉ dừng đồng hồ lúc chờ người nộp bổ sung, ghi rõ lúc bắt đầu và kết thúc khoảng dừng. Không được trừ thời gian chờ cán bộ trong nội bộ xét hồ sơ.",
    ),
    practice: [
      t(
        "There are 25 eligible claims. Of 20 due, 16 finished on time, 2 finished late, and 2 are still open and overdue. Give the rate and the number not yet due.",
        "Có 25 hồ sơ đủ điều kiện. Trong 20 hồ sơ đã đến hạn, 16 xong đúng hạn, 2 xong trễ và 2 còn mở đã quá hạn. Báo tỷ lệ và số chưa đến hạn.",
      ),
      t(
        "16/20 = 80%, with five not yet due. Four of the due cases missed the target, not two.",
        "16/20 = 80%; còn năm hồ sơ chưa đến hạn. Có bốn hồ sơ đã đến hạn không đạt, không phải hai.",
      ),
    ],
    check: [
      t(
        "Which case belongs in the denominator of the on-time rate at this cutoff?",
        "Trường hợp nào phải có trong mẫu số tính đúng hạn ở thời điểm chốt?",
      ),
      t(
        "An eligible open claim already past its due time.",
        "Hồ sơ đủ điều kiện, còn mở nhưng đã quá hạn.",
      ),
      t("A claim to be submitted tomorrow.", "Hồ sơ ngày mai mới nộp."),
      t(
        "An eligible claim whose deadline is tomorrow.",
        "Hồ sơ đủ điều kiện nhưng ngày mai mới đến hạn.",
      ),
    ],
  }),
];
