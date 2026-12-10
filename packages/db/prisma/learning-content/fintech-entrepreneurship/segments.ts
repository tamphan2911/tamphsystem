import { fintechLesson, fintechPractice, source, t } from "./model";

export const segments = [
  fintechLesson({
    key: "separate-the-user-buyer-and-approver",
    title: t(
      "The user, buyer, and approver can be different people",
      "Người dùng, người trả tiền và người phê duyệt có thể khác nhau",
    ),
    concept: t(
      "A user performs the task. A buyer commits money. An approver can authorize or block use, even without doing the work or paying. In a small shop one person can fill every role. In a chain the roles often split. A customer segment is not just a demographic label: for this course it is a group with a similar job, alternatives and a similar path to adoption.",
      "Người dùng trực tiếp làm việc. Người mua quyết định chi tiền. Người phê duyệt có thể cho phép hoặc chặn việc sử dụng dù không trực tiếp làm hay trả tiền. Ở quầy nhỏ, một người có thể kiêm cả ba vai. Ở chuỗi, các vai thường tách ra. Phân khúc không chỉ là nhãn nhân khẩu học: trong khóa này, đó là nhóm có công việc, lựa chọn thay thế và cách đưa sản phẩm vào dùng tương tự nhau.",
    ),
    method: t(
      "Keep separate records of who performs the task, who can purchase, and what conditions the approver sets. Match evidence to the decision: a timed task shows use, a verified payment shows that one buyer acted, and an approval decision shows that a particular restriction was lifted. Do not multiply positive user interviews into paid demand forecasts.",
      "Ghi riêng ai thao tác, ai có thể mua và người duyệt đặt điều kiện nào. Chọn bằng chứng theo quyết định cần kiểm: thao tác có bấm giờ cho thấy cách dùng; một khoản đã thu xác nhận một người mua đã hành động; quyết định phê duyệt cho biết một hạn chế cụ thể đã được gỡ bỏ. Đừng biến số người dùng nói thích thành dự báo số người trả tiền.",
    ),
    worked: t(
      "At a one-owner outlet, the owner reconciles payouts and can purchase the app. At a three-branch chain, staff run the reconciliation, procurement signs the contract, and a finance head must approve the data fields. A fast staff trial in the chain is evidence about usability, not proof that procurement or finance has agreed. Write a distinct follow-up for each role.",
      "Ở quầy do một chủ tự quản, chủ quầy vừa đối soát vừa có thể mua ứng dụng. Ở chuỗi ba cơ sở, nhân viên làm đối soát, bộ phận mua sắm ký hợp đồng và trưởng bộ phận tài chính phải duyệt các trường dữ liệu. Nhân viên dùng thử nhanh là bằng chứng về khả năng sử dụng, chưa có nghĩa mua sắm hoặc tài chính đã đồng ý. Hãy đặt câu hỏi tiếp theo riêng cho từng vai.",
    ),
    variation: t(
      "A buyer may pay a deposit subject to written approval. Keep the condition attached to the evidence. Do not count a refundable reservation as recurring revenue or assume a successful pilot grants permission for a larger rollout.",
      "Người mua có thể đặt cọc với điều kiện phải được duyệt bằng văn bản. Khi ghi bằng chứng, phải ghi kèm điều kiện. Không tính khoản giữ chỗ có thể hoàn lại là doanh thu định kỳ, cũng không coi thử thành công là đã được phép mở rộng.",
    ),
    practice: [
      t(
        `Open the [discovery observations](${fintechPractice}/discovery-observations.csv) in a spreadsheet. One row is a role-specific observation, not necessarily a unique shop. For independent shops, count observed operator attempts and unassisted completions. Separately count owners who paid a nonzero pilot deposit. Report the two denominators and give one claim that these records do not support.`,
        `Mở [tệp quan sát khách hàng](${fintechPractice}/discovery-observations.csv) trong bảng tính. Mỗi dòng ghi một quan sát theo vai trò, không nhất thiết là một quầy riêng. Với quầy độc lập, đếm lượt nhân viên đã thao tác và số lượt tự hoàn thành. Đếm riêng chủ quầy đã đặt cọc lớn hơn 0. Ghi rõ hai mẫu số và nêu một kết luận mà dữ liệu này chưa chứng minh được.`,
      ),
      t(
        "Three independent operators tried the task; only I01 finished unassisted (1/3). Three independent owners have a recorded deposit value; only I04 paid a nonzero deposit (1/3). Blank amounts on operator rows are not zero payments. These records do not establish ongoing willingness to pay or prove chain approvals.",
        "Ba nhân viên quầy độc lập đã thử; chỉ I01 tự hoàn thành (1/3). Ba chủ quầy độc lập có số tiền cọc được ghi; chỉ I04 đặt cọc lớn hơn 0 (1/3). Ô cọc trống trên dòng nhân viên không phải khoản thanh toán bằng 0. Dữ liệu chưa chứng minh khách sẽ tiếp tục trả tiền hay chuỗi đã phê duyệt sử dụng.",
      ),
    ],
    reading: source(
      "https://www.oreilly.com/library/view/running-lean-3rd/9781098108762/ch08.html",
      "Running Lean, chapter 8: Finding Prospects and Conducting Interviews",
      t(
        "For each role in the chain, name one past action worth asking about before you share the prototype.",
        "Với mỗi vai trong chuỗi, chọn một hành động đã xảy ra để hỏi trước khi đưa nguyên mẫu.",
      ),
    ),
    check: [
      t(
        "A chain cashier completes the trial unaided, but procurement says it has no budget code and finance has not approved the export. What has the team verified?",
        "Thu ngân của chuỗi tự làm xong buổi thử, nhưng bộ phận mua sắm chưa có mã ngân sách và tài chính chưa duyệt tệp xuất. Nhóm đã xác minh được gì?",
      ),
      t(
        "One person could perform this trial; purchase and approval remain unverified.",
        "Một người thực hiện được bài thử; quyết định mua và phê duyệt vẫn chưa được xác nhận.",
      ),
      t(
        "The chain has committed to buy because a cashier succeeded.",
        "Chuỗi đã cam kết mua vì một thu ngân làm được.",
      ),
      t(
        "Finance approved the export when the cashier tried it.",
        "Tài chính đã duyệt tệp xuất khi thu ngân dùng thử.",
      ),
    ],
    explanation: t(
      "Task performance, budget commitment and data approval are evidence about different decisions. Keep each claim within the role that can make that decision.",
      "Kết quả thao tác, cam kết chi tiền và duyệt dữ liệu là bằng chứng cho ba quyết định khác nhau. Chỉ kết luận trong phạm vi vai trò có quyền quyết định việc đó.",
    ),
    minutes: 20,
    workshop: true,
  }),
  fintechLesson({
    key: "test-a-switch-before-building-automation",
    title: t(
      "Test whether customers switch before automating",
      "Thử xem khách có đổi cách làm trước khi tự động hóa",
    ),
    concept: t(
      "A prototype represents an idea so a team can learn before building the full service. A concierge pilot delivers part of the proposed service manually and makes that manual support explicit. This can isolate whether customers value a result, but it does not prove a software system can provide it reliably or cheaply. Adoption means repeated use at the real decision point, not just approval of an idea in an interview.",
      "Nguyên mẫu thể hiện ý tưởng để nhóm có thể học trước khi xây dịch vụ đầy đủ. Một đợt thử hỗ trợ thủ công cung cấp một phần dịch vụ bằng người thật và nói rõ điều đó. Cách này giúp xem khách có cần kết quả hay không, nhưng chưa chứng minh phần mềm sẽ làm ổn định và ít tốn kém. Chấp nhận sử dụng nghĩa là dùng lại khi gặp công việc thật, không chỉ nói đồng ý trong buổi phỏng vấn.",
    ),
    method: t(
      "Choose one recurring decision, such as which payout needs a follow-up. State the comparison method, the dates, a behavioral threshold, and a guardrail. Ask customers to choose between the usual process and the pilot at the next real opportunity. Record missing trials, support time and mismatches; report any special help that would not be available after launch.",
      "Chọn một quyết định lặp lại, chẳng hạn khoản tiền về nào cần kiểm tra tiếp. Ghi cách đối chiếu, các ngày, ngưỡng hành vi và giới hạn an toàn. Ở lần thực hiện tiếp theo, cho khách chọn giữa cách cũ và cách thử. Ghi lượt không đo được, thời gian hỗ trợ và lỗi ghép; nêu rõ nếu có hỗ trợ đặc biệt mà khi đưa sản phẩm vào dùng sẽ không còn.",
    ),
    worked: t(
      "Eight eligible shops try a human-prepared exception list. Six choose to use it at their next scheduled close, but analysts spend 25 minutes per shop preparing the reports. If the pre-set threshold is at least five of eight choosing the list again, that behavior warrants further study. It does not demonstrate that a fully automated subscription can be delivered for five minutes of staff time per shop.",
      "Tám quầy đủ điều kiện thử danh sách sai lệch do nhân viên lập. Sáu quầy chọn dùng lại ở lần chốt sổ kế tiếp, nhưng nhóm phân tích mất 25 phút mỗi quầy để làm báo cáo. Nếu ngưỡng đặt trước là ít nhất năm trong tám quầy chọn dùng lại, kết quả cho thấy nên nghiên cứu tiếp. Nó chưa chứng minh gói tự động có thể vận hành với chỉ năm phút làm việc của nhân viên mỗi quầy.",
    ),
    variation: t(
      "A polished screen can test whether labels are understandable but not whether the proposed result is worth switching for. Conversely, a manual report can test value without testing the final interface. Select the cheaper experiment that addresses the uncertain claim you need to decide next.",
      "Giao diện đẹp có thể giúp thử xem nhãn có dễ hiểu không, nhưng chưa biết khách có thấy kết quả đáng để đổi cách làm không. Ngược lại, báo cáo thủ công có thể đo giá trị mà chưa kiểm giao diện sau cùng. Chọn phép thử ít tốn công hơn nhưng trả lời đúng giả định cần quyết định tiếp theo.",
    ),
    practice: [
      t(
        "Nine merchants are scheduled for a repeat choice. Five choose the new workflow, two keep the old one, and two fail to attend. Before the trial, the team required at least six of the nine originally scheduled to choose it. Report the result using that rule and explain why five out of seven is not the test result. Propose a way to follow up on missed appointments without changing the existing decision.",
        "Chín chủ quầy được hẹn để chọn lại. Năm người chọn quy trình mới, hai người giữ cách cũ và hai người vắng mặt. Trước khi thử, nhóm yêu cầu ít nhất sáu trong chín người đã hẹn chọn cách mới. Báo kết quả theo quy tắc đó, giải thích vì sao không được dùng năm trên bảy, rồi đề xuất cách hỏi nhóm vắng mà không sửa quyết định của đợt này.",
      ),
      t(
        "Five of nine is below six of nine. Five of seven describes attendees only, not the original measure. Follow up with a neutral question about timing or obstacles and record the result separately; if appropriate, schedule another pre-specified trial.",
        "Năm trong chín không đạt ngưỡng sáu trong chín. Năm trong bảy chỉ mô tả người có mặt, không phải chỉ số ban đầu. Hỏi trung lập về lịch hẹn hoặc trở ngại, ghi riêng kết quả; nếu phù hợp thì lên lịch thử lại với quy tắc xác định trước.",
      ),
    ],
    check: [
      t(
        "In a manual pilot, repeated use increases, but every report needs an analyst to correct twenty rows. Which conclusion is warranted?",
        "Trong đợt thử thủ công, số lượt dùng lại tăng nhưng mỗi báo cáo cần nhân viên sửa hai mươi dòng. Kết luận nào có căn cứ?",
      ),
      t(
        "There is evidence of repeated use under manual support; automatic accuracy and cost still need testing.",
        "Có bằng chứng dùng lại khi có hỗ trợ thủ công; vẫn phải thử độ chính xác và chi phí khi tự động hóa.",
      ),
      t(
        "The launch cost is proven because customers used it again.",
        "Chi phí khi triển khai đã được chứng minh vì khách dùng lại.",
      ),
      t(
        "The correction work disproves all evidence that customers value the output.",
        "Việc phải sửa dòng phủ nhận mọi bằng chứng rằng khách cần kết quả.",
      ),
    ],
    explanation: t(
      "The pilot varies the availability of a result, but staff supply a production step that the eventual system must still replace or budget for. Cost and reliability are separate hypotheses.",
      "Đợt thử cung cấp một kết quả, nhưng nhân viên còn làm một bước mà hệ thống sau này phải thay thế hoặc bố trí chi phí. Chi phí và độ tin cậy là hai giả định cần kiểm riêng.",
    ),
    minutes: 19,
  }),
];
