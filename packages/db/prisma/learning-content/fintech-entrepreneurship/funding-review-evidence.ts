import { fintechLesson, source, sources, t } from "./model";

export const fundingReviewEvidence = [
  fintechLesson({
    key: "distinguish-draft-terms-closing-conditions-and-bank-receipts",
    title: t(
      "Track each financing condition to a dated decision",
      "Theo dõi từng điều kiện cấp vốn đến quyết định có ngày",
    ),
    concept: t(
      "A term sheet summarizes proposed terms; its effect depends on the actual document. A closing condition is an event or deliverable the case requires before funding. An accepted milestone is different from the bank confirming that the release cleared. A single 'approved' flag cannot show which of those events has happened.",
      "Bảng điều khoản tóm tắt đề nghị; hiệu lực đến đâu phải xem văn bản thực tế. Điều kiện hoàn tất là việc phải xảy ra hoặc tài liệu phải có trước khi cấp vốn theo bài. Cột mốc đã nghiệm thu khác với ngân hàng xác nhận tiền về. Một nhãn ‘đã duyệt’ không cho biết đã tới bước nào.",
    ),
    method: t(
      "Write one row per prerequisite with evidence, owner, date and status. Record proposed, signed, condition satisfied and cash cleared separately. In a dated cash plan, label a proposed or conditional receipt as a scenario, not as spendable cash. Keep costs due before the receipt in the plan.",
      "Mỗi điều kiện ghi một dòng gồm chứng từ, người phụ trách, ngày và trạng thái. Tách đang đề nghị, đã ký, đã đủ điều kiện và tiền đã về. Trong lịch tiền, để khoản đề nghị hoặc còn điều kiện ở kịch bản riêng, không coi là tiền dùng được. Vẫn giữ chi phí đến hạn trước ngày nhận.",
    ),
    worked: t(
      "A proposed 90 million VND seed installment is signed Monday, subject to an approval recorded Wednesday. The bank confirms clearing Friday. A payroll payment comes due Thursday. Even if both documents are valid, this installment cannot cover Thursday payroll unless the venture has another verified earlier source. Record all three dated steps rather than backdating cash to Monday.",
      "Đợt vốn hạt giống 90 triệu đồng ký thứ Hai, cần phê duyệt và được duyệt thứ Tư. Ngân hàng xác nhận tiền về thứ Sáu. Lương đến hạn thứ Năm. Dù văn bản ký và duyệt đều hợp lệ, đợt vốn này chưa bù lương thứ Năm nếu không có nguồn khác đã xác minh về sớm. Ghi cả ba mốc thay vì lùi ngày thu về thứ Hai.",
    ),
    variation: t(
      "If all contractual conditions pass yet the bank still has no cleared credit, mark a timing exception and confirm the settlement route. A promised release and its timing should not be quietly moved to fit a budget.",
      "Nếu đã đủ điều kiện theo thỏa thuận nhưng ngân hàng chưa ghi có, đánh dấu lệch lịch và kiểm đường chuyển tiền. Không tự đổi mốc giải ngân cho vừa ngân sách.",
    ),
    practice: [
      t(
        "The team must pay 18 million VND Wednesday and maintain a 10 million reserve. It has 22 million spendable. An installment of 30 million has a signed schedule but clears Thursday if its final condition passes. Give the Wednesday gap and two entries for the closing checklist.",
        "Nhóm phải trả 18 triệu đồng thứ Tư và giữ 10 triệu dự phòng. Có 22 triệu dùng được. Lịch đã ký ghi đợt 30 triệu về thứ Năm nếu đủ điều kiện cuối. Tính thiếu hụt thứ Tư và nêu hai dòng trong danh sách kiểm trước khi dùng vốn.",
      ),
      t(
        "Wednesday balance is 4 million VND, so the reserve gap is 6 million. List verification and owner for the outstanding condition, then bank verification of the cleared receipt. Secure at least 6 million of confirmed timely usable cash or change a genuinely deferrable expense; do not count Thursday on Wednesday.",
        "Thứ Tư còn 4 triệu đồng, thiếu 6 triệu so với dự phòng. Ghi điều kiện còn thiếu, cách xác minh và người phụ trách; rồi ghi chứng từ ngân hàng xác nhận tiền đã về. Thu xếp ít nhất 6 triệu dùng được đã xác nhận đúng lúc hoặc dời khoản thật sự hoãn được; không cộng tiền thứ Năm vào thứ Tư.",
      ),
    ],
    check: [
      t(
        "An approval arrives Wednesday but the bank receipt is Friday. Which source proves money can be used Wednesday?",
        "Phê duyệt đến thứ Tư nhưng tiền ngân hàng về thứ Sáu. Nguồn nào chứng minh dùng được khoản này từ thứ Tư?",
      ),
      t(
        "Neither establishes spendable cash on Wednesday.",
        "Không nguồn nào xác nhận khoản này dùng được thứ Tư.",
      ),
      t(
        "The signature, because it moves money retroactively.",
        "Chữ ký, vì làm tiền về từ trước.",
      ),
      t(
        "The Friday receipt, automatically recorded two days earlier.",
        "Sao kê thứ Sáu, tự động ghi sớm hai ngày.",
      ),
    ],
    explanation: t(
      "A satisfied condition and an available receipt are distinct. Make cash decisions on the actual available date.",
      "Đủ điều kiện và tiền đã dùng được là hai việc khác. Quyết định chi theo đúng ngày tiền có sẵn.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "prepare-evidence-for-diligence-without-sharing-raw-customer-files",
    title: t(
      "Build a review trail for financing claims",
      "Lập đường kiểm chứng cho nhận định khi gọi vốn",
    ),
    concept: t(
      "Due diligence checks the evidence behind a financing decision. A claim register links what the pitch says to a dated and scoped source that a reviewer can verify. A pitch, summary, and underlying records can have different authorized audiences. Evidence that can be traced need not be exposed publicly.",
      "Thẩm định trước đầu tư kiểm bằng chứng đứng sau quyết định rót vốn. Bảng theo dõi nhận định nối điều nói trong bài gọi vốn với nguồn có ngày, phạm vi rõ để người rà kiểm được. Bài trình bày, bản tổng hợp và chứng từ gốc có thể dành cho các nhóm xem khác nhau. Kiểm lại được không có nghĩa phải công khai.",
    ),
    method: t(
      "For each material claim record its definition, period, observed or forecast status, reference, verification owner and the narrowest permitted audience. Reconcile cash from receipts rather than using a summary label alone. Remove raw merchant contact details from the pitch; requests for underlying records need their own scope and approval.",
      "Với mỗi nhận định quan trọng, ghi định nghĩa, kỳ đo, là số quan sát hay dự báo, mã nguồn, người xác minh và nhóm được xem hẹp nhất đủ dùng. Đối chiếu tiền từ biên nhận thay vì tin nhãn tổng hợp. Bỏ thông tin liên hệ gốc của quầy khỏi bài gọi vốn; yêu cầu xem chứng từ chi tiết phải được rà phạm vi và quyền riêng.",
    ),
    worked: t(
      "The pitch says 12 shops paid. The approved receipt summary contains seven initial setup charges, two fully refunded, and no renewal invoices. The analyst changes the slide to seven initial charges, five retained after full refunds, and no observed renewals. The slide uses a summary; a named reviewer can trace the amounts to dated receipts through an approved process.",
      "Bài gọi vốn ghi 12 quầy đã trả. Bảng biên nhận được phép dùng chỉ có bảy lần trả phí cài đặt, hai lần đã hoàn đủ và không có hóa đơn gia hạn. Người phân tích sửa thành bảy lần thu đầu, còn năm sau hoàn đủ và chưa quan sát gia hạn. Slide dùng số tổng hợp; người được giao rà có thể truy khoản tiền về biên nhận có ngày theo quy trình đã duyệt.",
    ),
    variation: t(
      "If evidence is not accessible to an investor, the analyst can still state the limitation and request an approved summary or an independent verification. Do not upgrade a forecast to observed traction to avoid sharing a source.",
      "Nếu nhà đầu tư chưa được xem chứng từ, vẫn có thể ghi hạn chế rồi xin bản tổng hợp đã duyệt hoặc xác minh độc lập. Đừng đổi một dự báo thành kết quả đã quan sát chỉ để khỏi phải giải thích nguồn.",
    ),
    practice: [
      t(
        "The venture claims it saves every stall 20 minutes and has a recurring revenue base. The only evidence is five demonstrations with a 12-minute median time saving among four successful tasks, and three verified one-time setup fees. Write two defensible pitch lines and one owner or record that can verify each.",
        "Dự án nói mọi quầy tiết kiệm 20 phút và đã có nguồn thu định kỳ. Chứng từ chỉ có năm lượt thử; trong bốn lượt làm đúng, trung vị tiết kiệm 12 phút, và có ba khoản phí cài đặt một lần đã xác minh. Viết hai dòng có căn cứ và nêu người hoặc chứng từ kiểm được từng dòng.",
      ),
      t(
        "For this test, four of five demonstration tasks succeeded; those four showed a median saving of 12 minutes, verifiable in the dated timing log. The approved receipt summary records three setup payments; it does not show recurring purchases. Ask the responsible owner to verify both without distributing raw customer files.",
        "Trong đợt thử, bốn trên năm lượt làm đúng; trung vị tiết kiệm của bốn lượt là 12 phút, có thể kiểm trong nhật ký có ngày. Bảng biên nhận được duyệt ghi ba khoản thu cài đặt, chưa cho thấy mua định kỳ. Nhờ người phụ trách xác minh hai số mà không phải phát tán hồ sơ khách gốc.",
      ),
    ],
    reading: source(
      sources.pitch,
      "Running Lean, chapter 5: The Investor Worldview",
      t(
        "Choose one claim in the pitch and describe what could verify it.",
        "Chọn một nhận định trong bài gọi vốn và nêu bằng chứng kiểm được.",
      ),
    ),
    check: [
      t(
        "An investor asks for the raw merchant file to verify an aggregate claim. What should the team check first?",
        "Nhà đầu tư xin tệp quầy gốc để kiểm một số tổng hợp. Nhóm kiểm gì trước?",
      ),
      t(
        "Whether an approved summary or independent review can verify the claim with less exposure.",
        "Bản tổng hợp được duyệt hay người rà độc lập có kiểm được mà cần ít dữ liệu hơn không.",
      ),
      t(
        "Whether sending all records would make the pitch more persuasive.",
        "Gửi cả hồ sơ có làm bài gọi vốn thuyết phục hơn không.",
      ),
      t(
        "Whether to relabel the number as a forecast and still call it actual.",
        "Có nên sửa thành dự báo nhưng vẫn gọi là số thật không.",
      ),
    ],
    explanation: t(
      "A claim's reproducibility and data-sharing authorization are separate. Prove the claim with the narrowest authorized evidence.",
      "Khả năng kiểm lại và quyền chia sẻ là hai việc khác. Dùng phạm vi chứng từ nhỏ nhất mà vẫn đủ và được phép.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "write-a-milestone-pass-fail-and-hold-investor-ask",
    title: t(
      "Ask for funding to reach a decision, not just finish tasks",
      "Gọi vốn để tới mốc ra quyết định, không chỉ làm xong việc",
    ),
    concept: t(
      "An activity describes work the team plans to perform. A milestone is an observable result used to decide what happens next. An investor ask ties an amount and timing to that evidence. 'Hold' is useful when verification or permission is missing; it is neither success nor a demonstrated failure of the hypothesis.",
      "Hoạt động là việc nhóm dự định làm. Cột mốc là kết quả có thể quan sát để quyết việc sau. Đề nghị gọi vốn gắn số tiền và thời điểm với bằng chứng đó. ‘Tạm chờ’ dùng khi thiếu xác minh hay quyền; chưa phải thành công cũng chưa chứng minh giả thuyết sai.",
    ),
    method: t(
      "Start with a decision date and a scoped group. Set an outcome threshold, an independent quality or permission check, and named verification records. State what will be funded, what stays out of scope, and what happens if the test passes, fails, or cannot be verified. Separate that rule from the pitch's expected case.",
      "Bắt đầu với ngày quyết và phạm vi nhóm thử. Đặt ngưỡng kết quả, bước kiểm chất lượng hoặc quyền độc lập và nêu hồ sơ xác minh. Ghi vốn dùng làm gì, phần nào không làm, và xử lý khi đạt, trượt hay chưa rõ. Tách quy tắc quyết định khỏi kịch bản dự kiến trên slide.",
    ),
    worked: t(
      "The team requests 40 million VND for a one-source pilot. By week four, eight of ten eligible shops must independently close with the correct verified balance and no critical error. Then review whether to invest in a second source. A verified critical error pauses expansion even if nine finish; missing authorized validation means hold, not round up the score.",
      "Nhóm xin 40 triệu đồng để thử một nguồn. Đến tuần bốn, tám trong mười quầy đủ điều kiện phải tự chốt đúng số dư đã kiểm và không có lỗi trọng yếu. Sau đó mới xem có đầu tư thêm nguồn thứ hai không. Xác minh lỗi trọng yếu thì hoãn mở rộng dù chín quầy xong; thiếu xác minh được phép thì chờ, không làm tròn cho qua.",
    ),
    variation: t(
      "A repeated target must specify whether the entire group or only those reaching eligibility are counted. If the group changes, record it openly rather than comparing different denominators as though they are the same.",
      "Mục tiêu lặp lại phải nói tính cả nhóm hay chỉ người đến mốc đủ điều kiện. Nếu nhóm đổi, ghi công khai thay vì so hai mẫu số khác nhau như thể một.",
    ),
    practice: [
      t(
        "Replace this pitch line: 'We need 65 million VND to build two connectors and hire a person.' The next decision is whether shop owners can reconcile one permitted source without staff help. Draft a bounded ask, a success rule, a stop or hold rule, and one work item excluded until a later decision.",
        "Thay câu gọi vốn: ‘Cần 65 triệu đồng làm hai bộ kết nối và tuyển một người.’ Quyết định tiếp là chủ quầy có tự đối soát được một nguồn được phép hay không. Viết đề nghị có phạm vi, tiêu chí đạt, tiêu chí dừng hoặc chờ, và một việc chưa làm tới khi có quyết định sau.",
      ),
      t(
        "Example: request the documented cost of one-source setup and verification through a four-week trial; do not carry the full 65 million into the narrower ask without recalculating. Require at least eight of ten eligible shops to produce an independently verified result with no critical error. Stop for a verified critical error, hold for missing approved records, and defer the second connector until the result is reviewed.",
        "Ví dụ: xin số tiền đã tính cho cài đặt một nguồn và xác minh trong bốn tuần; đừng giữ nguyên 65 triệu khi thu hẹp mà chưa tính lại. Cần ít nhất tám trong mười quầy tự làm ra kết quả đã kiểm, không có lỗi trọng yếu. Dừng nếu xác minh lỗi trọng yếu, chờ nếu thiếu hồ sơ được duyệt và để bộ kết nối thứ hai sau khi rà kết quả.",
      ),
    ],
    reading: source(
      sources.feasibility,
      "Running Lean, chapter 4: Now–Next–Later rollout plan",
      t(
        "Name the irreversible work that can wait for the next decision.",
        "Nêu việc khó quay lại có thể để tới quyết định sau.",
      ),
    ),
    check: [
      t(
        "The team hired a developer and finished a connector, but the acceptance evidence is missing. What can it say about the milestone?",
        "Nhóm đã tuyển người và làm xong bộ kết nối, nhưng thiếu chứng từ nghiệm thu. Nói được gì về cột mốc?",
      ),
      t(
        "The activities are complete; the outcome has not been verified.",
        "Việc dự kiến đã làm xong; kết quả cần đạt chưa được xác minh.",
      ),
      t(
        "The outcome is automatically proven by spending the budget.",
        "Tự chứng minh đạt vì đã chi ngân sách.",
      ),
      t(
        "The product has stable recurring revenue now.",
        "Sản phẩm đã có doanh thu định kỳ ổn định.",
      ),
    ],
    explanation: t(
      "A milestone tests the result needed for a decision. Completed activities are inputs to that test.",
      "Cột mốc kiểm kết quả cần có để ra quyết định. Việc đã làm chỉ là đầu vào cho phép kiểm.",
    ),
    minutes: 24,
  }),
];
