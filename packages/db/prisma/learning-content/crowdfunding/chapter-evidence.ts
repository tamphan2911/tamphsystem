import { chapter, crowdChapter, topic } from "./chapter-path";
import { t } from "./model";

export const lendingChapter = crowdChapter({
  key: "lending-and-investment",
  title: t(
    "Lending contracts, credit risk, and equity",
    "Hợp đồng vay, rủi ro tín dụng và vốn cổ phần",
  ),
  existingFoundation: "theory-debt-equity-and-risk",
  map: t(
    "Chapter 4 distinguishes matching from balance-sheet lending and explains credit assessment. Chapter 5 then contrasts ownership with repayment. Use both before tracing installments, fees and actual returns.",
    "Chương 4 phân biệt nền tảng ghép bên vay với bên cho vay và nền tảng dùng vốn của mình để cho vay, rồi giải thích thẩm định tín dụng. Chương 5 đối chiếu quyền sở hữu với quyền được trả nợ. Nắm hai phần trước khi theo dõi kỳ trả, phí và kết quả đầu tư thực tế.",
  ),
  concepts: [
    topic(
      "lending-risk-and-role",
      t(
        "Who funds, services, and bears a loan's credit risk?",
        "Ai cấp vốn, quản lý khoản vay và chịu rủi ro tín dụng?",
      ),
      chapter(4, "Classification of models and risk assessment"),
      t(
        "Compare the classic matching arrangement in Figure 4.1 with balance-sheet lending, then read the risk assessment section.",
        "So sánh cách ghép bên vay và bên cho vay trong Hình 4.1 với mô hình dùng vốn trên bảng cân đối; sau đó đọc phần thẩm định rủi ro.",
      ),
      t(
        "Origination sets up a loan. Funding provides principal; servicing handles scheduled collections, arrears and related records. The party exposed to nonpayment is the one whose cash recovery falls when the borrower pays less, after accounting for any enforceable protection.",
        "Khởi tạo là bước thiết lập khoản vay. Cấp vốn là đưa tiền gốc cho bên vay; quản lý khoản vay gồm thu tiền theo lịch, theo dõi nợ quá hạn và lưu hồ sơ. Bên chịu rủi ro không trả nợ là bên thu hồi ít tiền hơn khi người vay trả thiếu, sau khi tính đến các biện pháp bảo vệ có thể thực thi.",
      ),
      t(
        "Where a platform only matches the parties, it can administer payments without absorbing credit losses. Where it funds and retains the loan, nonpayment can directly reduce its asset value. Credit assessment looks at ability and incentives to pay. Expected loss distinguishes how likely default is, the balance exposed when it occurs, and the share not recovered.",
        "Nếu nền tảng chỉ kết nối các bên, nó có thể quản lý thanh toán mà không gánh tổn thất tín dụng. Nếu nền tảng bỏ vốn và giữ khoản vay, việc không trả nợ có thể trực tiếp làm giảm giá trị tài sản của nó. Thẩm định tín dụng xem cả khả năng lẫn động cơ trả nợ. Khi xét tổn thất kỳ vọng, cần tách khả năng vỡ nợ, số dư chịu rủi ro tại thời điểm đó và tỷ lệ không thu hồi được.",
      ),
      t(
        "A guarantee can move some exposure to the guarantor without eliminating it. Check its scope and ability to pay. Servicing disruption, funding liquidity and default are distinct risks even if they affect the same payment timeline.",
        "Bảo lãnh có thể chuyển một phần rủi ro sang bên bảo lãnh chứ không xóa rủi ro. Hãy kiểm tra phạm vi bảo lãnh và khả năng chi trả. Gián đoạn thu nợ, thiếu thanh khoản và vỡ nợ là các rủi ro khác nhau dù cùng có thể ảnh hưởng đến lịch trả.",
      ),
    ),
    topic(
      "equity-rights-and-exit",
      t(
        "Shareholder rights, dilution, and exit",
        "Quyền cổ đông, pha loãng và khả năng thoái vốn",
      ),
      chapter(5, "Equity Crowdfunding Principles"),
      t(
        "In Figure 5.2 and the text that follows, separate campaign acceptance from the rights of the share class.",
        "Trong Hình 5.2 và phần giải thích sau hình, phân biệt việc chiến dịch được chấp nhận với quyền gắn với loại cổ phần.",
      ),
      t(
        "Equity gives a residual interest in a venture, not a scheduled repayment claim. Voting, information and participation in distributions can depend on the share class and terms. Ownership is not the same as the ability to sell an interest whenever its holder wishes.",
        "Cổ phần cho người góp vốn quyền hưởng phần giá trị còn lại của doanh nghiệp, không phải quyền đòi trả tiền theo lịch. Quyền biểu quyết, tiếp cận thông tin và nhận phân phối lợi ích có thể tùy loại cổ phần và điều khoản. Có quyền sở hữu không đồng nghĩa với có thể bán bất cứ lúc nào.",
      ),
      t(
        "New shares can reduce an existing holder's ownership fraction even if the number of shares they hold stays the same. A smaller fraction need not mean a lower stake value: new capital can change the venture's value too. Assess cash distributions and possible exits separately from a valuation quoted at a funding round.",
        "Phát hành thêm cổ phần có thể làm tỷ lệ sở hữu của cổ đông hiện tại giảm dù số cổ phần họ nắm giữ không đổi. Tỷ lệ thấp hơn không nhất thiết làm giá trị phần sở hữu giảm, vì vốn mới cũng có thể làm giá trị doanh nghiệp thay đổi. Hãy xét khoản tiền được phân phối và khả năng thoái vốn riêng với mức định giá tại một vòng gọi vốn.",
      ),
      t(
        "Do not infer equal voting rights, priority, or an exit date from the advertised name of an instrument. Read the actual terms. A plausible future sale is not realized cash, and an ownership percentage alone does not tell you what will be paid.",
        "Không suy ra quyền biểu quyết ngang nhau, thứ tự ưu tiên hay thời điểm thoái vốn chỉ từ tên công cụ được quảng bá. Cần đọc điều khoản cụ thể. Khả năng bán trong tương lai không phải tiền đã nhận, và tỷ lệ sở hữu chưa cho biết sẽ nhận được bao nhiêu.",
      ),
    ),
  ],
  review: [
    [
      t(
        "The servicer changes, while the borrower and legal holder of the claim stay the same. Which risk changed first?",
        "Đơn vị quản lý khoản vay thay đổi, còn bên vay và bên nắm quyền đòi nợ giữ nguyên. Rủi ro nào thay đổi trực tiếp trước tiên?",
      ),
      t(
        "The continuity of servicing changes. Reconcile the payment and arrears records at handoff; the change does not itself transfer the loan's credit exposure.",
        "Tính liên tục của công tác thu và quản lý nợ thay đổi. Cần đối chiếu các khoản đã trả và nợ quá hạn khi bàn giao; việc đổi bên quản lý không tự chuyển rủi ro tín dụng.",
      ),
    ],
    [
      t(
        "Two loans have the same likelihood of default. Why can their expected losses differ?",
        "Hai khoản vay có cùng khả năng vỡ nợ. Vì sao tổn thất kỳ vọng vẫn có thể khác nhau?",
      ),
      t(
        "They can have different balances exposed at default or different recoveries. Default frequency does not measure the amount lost.",
        "Số dư chịu rủi ro khi vỡ nợ hoặc tỷ lệ thu hồi có thể khác nhau. Tần suất vỡ nợ không đo số tiền mất.",
      ),
    ],
    [
      t(
        "What evidence would show that a guarantee transfers only part of the credit exposure?",
        "Bằng chứng nào cho thấy bảo lãnh chỉ chuyển một phần rủi ro tín dụng?",
      ),
      t(
        "Read the cap, covered events, exclusions and expiry. The lender can still bear the uncovered balance and the possibility the guarantor cannot pay.",
        "Đọc mức trần, sự kiện được bảo lãnh, trường hợp loại trừ và thời hạn. Bên cho vay vẫn có thể chịu phần dư nợ không được bảo lãnh và rủi ro bên bảo lãnh không trả được.",
      ),
    ],
    [
      t(
        "Why can an ownership percentage fall without proving the holder has lost money?",
        "Vì sao tỷ lệ sở hữu giảm chưa chứng minh cổ đông đã mất tiền?",
      ),
      t(
        "A new issue enlarges the total share count. The value of the company and the terms of different classes can change, and a change in fraction is not a realized cash loss.",
        "Phát hành mới làm tổng số cổ phần tăng. Giá trị doanh nghiệp và quyền của các loại cổ phần cũng có thể thay đổi. Tỷ lệ giảm không đồng nghĩa với khoản lỗ bằng tiền đã thực hiện.",
      ),
    ],
  ],
  followUp: t(
    "Trace lender, borrower and platform in Figure 4.1. Compare the exposure there with the rights discussed after Figure 5.2. Explain which claim depends on repayment and which depends on the venture's residual value.",
    "Lần theo vai trò bên cho vay, bên vay và nền tảng trong Hình 4.1. Đối chiếu rủi ro đó với quyền cổ đông trình bày sau Hình 5.2. Giải thích quyền nào phụ thuộc việc trả nợ và quyền nào phụ thuộc phần giá trị còn lại của doanh nghiệp.",
  ),
});

export const governanceChapter = crowdChapter({
  key: "governance-and-controls",
  title: t(
    "Incentives, disclosure, and process controls",
    "Động cơ, công bố thông tin và kiểm soát quy trình",
  ),
  existingFoundation: "theory-governance-accountability-and-control-design",
  map: t(
    "Follow Chapter 8 from ethical risks by stakeholder to safeguards that address them. Then use the existing governance lessons to examine custody, dispute handling and the boundary between a promise and law.",
    "Theo chương 8 từ rủi ro đạo đức của từng bên đến biện pháp kiểm soát tương ứng. Sau đó dùng các bài quản trị hiện có để học việc giữ tiền, xử lý tranh chấp và phân biệt cam kết với quy định pháp luật.",
  ),
  concepts: [
    topic(
      "incentives-material-disclosure",
      t(
        "Conflicts of interest and useful disclosure",
        "Xung đột lợi ích và thông tin cần công bố",
      ),
      chapter(8, "Mapping Ethical Considerations in Crowdfunding"),
      t(
        "Compare the separate discussions of platforms, fundraisers and funders.",
        "Đối chiếu các phần riêng về nền tảng, bên huy động và người góp vốn.",
      ),
      t(
        "A conflict of interest exists when a person's other interest can pull a decision away from its stated purpose. A platform may earn fees from launches while also judging which launches pass its screening. A conflict is a condition to manage, not proof of misconduct.",
        "Xung đột lợi ích xảy ra khi một lợi ích khác có thể khiến người ra quyết định lệch khỏi mục đích đã nêu. Nền tảng có thể vừa thu phí khi chiến dịch mở, vừa quyết định chiến dịch nào qua thẩm định. Có xung đột là tình trạng cần quản lý, chưa phải bằng chứng đã làm sai.",
      ),
      t(
        "A useful disclosure identifies the price, risk, obligation or incentive that could change a participant's decision. It should reach the affected person before commitment in a form they can understand. Independent review can prevent an interested person from deciding alone; disclosure and review address different parts of the problem.",
        "Thông tin công bố có ích phải nêu khoản phí, rủi ro, nghĩa vụ hoặc động cơ có thể làm người tham gia đổi quyết định. Họ cần nhận được thông tin dễ hiểu trước khi cam kết. Khâu rà soát độc lập có thể ngăn người có lợi ích riêng tự quyết; công bố và rà soát xử lý hai phần khác nhau của vấn đề.",
      ),
      t(
        "Publishing a fee in a long policy does not make screening independent or resolve an inaccurate claim. Conversely, a second approver does not replace information a backer needs. The chapter's ethical framework is not a statement of current legal requirements.",
        "Ghi một khoản phí trong văn bản dài không làm việc thẩm định trở nên độc lập, cũng không sửa được thông tin sai. Ngược lại, có thêm người duyệt không thay thế thông tin người góp cần biết. Khung đạo đức của sách không phải bản tóm tắt quy định pháp luật hiện hành.",
      ),
    ),
    topic(
      "controls-authorization-reconciliation",
      t(
        "Preventive, detective, and corrective controls",
        "Kiểm soát phòng ngừa, phát hiện và khắc phục",
      ),
      chapter(8, "Platform mechanisms for addressing ethical pitfalls"),
      t(
        "Read the platform safeguards, then use the course's classification to ask what each can and cannot prevent.",
        "Đọc các biện pháp đối với nền tảng, rồi dùng cách phân loại trong bài để xét từng biện pháp ngăn được và không ngăn được điều gì.",
      ),
      t(
        "A preventive control blocks or reduces the chance of an unwanted event. A detective control finds an event or mismatch that has already arisen. A corrective response investigates, restores an appropriate state and documents the decision. A control should identify the event, responsible person and retained evidence.",
        "Kiểm soát phòng ngừa chặn hoặc giảm khả năng xảy ra sự việc không mong muốn. Kiểm soát phát hiện tìm sự việc hoặc chênh lệch đã phát sinh. Biện pháp khắc phục điều tra, đưa hồ sơ hoặc giao dịch về trạng thái phù hợp và lưu căn cứ xử lý. Mỗi biện pháp cần chỉ rõ sự việc nào được kiểm soát, ai phụ trách và giữ bằng chứng gì.",
      ),
      t(
        "Approving a particular payout amount and recipient before sending money can prevent an unreviewed transfer. Comparing the platform's paid records with independent bank records detects mismatches. A later correction should retain the original entry and the reason for the adjustment.",
        "Duyệt đúng số tiền và người nhận trước khi chuyển có thể ngăn khoản chi chưa được kiểm tra. So hồ sơ báo đã trả trên nền tảng với xác nhận độc lập của ngân hàng giúp phát hiện chênh lệch. Khi chỉnh sửa sau đó, cần giữ bút toán gốc và lý do điều chỉnh.",
      ),
      t(
        "An approval is ineffective if the approved details can change without reapproval. A comparison can miss problems if both records come from the same faulty source. Strong controls check the right version and use evidence suited to the risk.",
        "Phê duyệt không có tác dụng nếu nội dung đã duyệt có thể đổi mà không cần duyệt lại. Đối chiếu có thể bỏ sót sai sót nếu hai hồ sơ cùng lấy từ một nguồn sai. Kiểm soát tốt phải kiểm đúng phiên bản và dùng bằng chứng phù hợp với rủi ro.",
      ),
    ),
  ],
  review: [
    [
      t(
        "A reviewer is paid for each campaign launched. What is established before examining any particular decision?",
        "Người thẩm định được trả theo số chiến dịch mở. Có thể kết luận điều gì trước khi kiểm tra từng quyết định?",
      ),
      t(
        "There is a potential conflict between screening carefully and maximizing launches, not proof that any one decision was wrong. Review who made and independently verified each decision.",
        "Có khả năng xung đột giữa thẩm định thận trọng và mở nhiều chiến dịch, chưa chứng minh quyết định nào sai. Cần xem ai quyết định và ai kiểm tra độc lập.",
      ),
    ],
    [
      t(
        "Why is a verified bank reconciliation useful even when payouts require advance approval?",
        "Vì sao vẫn cần đối chiếu với ngân hàng dù khoản chi phải được duyệt trước?",
      ),
      t(
        "Approval checks the planned action. Reconciliation tests what actually moved, detecting failures, differences, or unintended duplicates that approval alone does not observe.",
        "Phê duyệt kiểm tra hành động dự kiến. Đối chiếu kiểm tra tiền thực chuyển, phát hiện lệnh thất bại, sai lệch hoặc chuyển trùng mà phê duyệt chưa thấy.",
      ),
    ],
    [
      t(
        "When can an accurate fee notice still be inadequate?",
        "Thông báo phí có thể đúng mà vẫn chưa đầy đủ khi nào?",
      ),
      t(
        "When it appears too late, is hard to understand, or omits the base or condition that determines what a participant pays. Accuracy alone does not make it usable.",
        "Khi thông báo đến quá muộn, khó hiểu hoặc thiếu căn cứ tính phí hay điều kiện quyết định số tiền phải trả. Đúng số liệu chưa đủ để người tham gia sử dụng được thông tin.",
      ),
    ],
    [
      t(
        "A payout is approved, then the recipient changes. What should remain in the record?",
        "Khoản chi đã duyệt nhưng sau đó thay đổi người nhận. Cần giữ lại gì trong hồ sơ?",
      ),
      t(
        "Keep the original version and approval, the revised details and reason, and a new approval tied to the changed request before paying.",
        "Giữ phiên bản và phê duyệt ban đầu, thông tin mới cùng lý do thay đổi, rồi lưu phê duyệt mới gắn với yêu cầu đã sửa trước khi chi.",
      ),
    ],
  ],
  followUp: t(
    "Choose one issue for a platform and another for a fundraiser in Chapter 8. For each, name a different control owner, the timing of the control, and the evidence it should leave.",
    "Chọn một vấn đề của nền tảng và một vấn đề của bên huy động trong chương 8. Với mỗi vấn đề, nêu người chịu trách nhiệm kiểm soát, thời điểm thực hiện và bằng chứng cần lưu.",
  ),
});

export const evidenceChapter = crowdChapter({
  key: "outcomes-and-network-evidence",
  title: t(
    "Market measurements, cohorts, and credible comparisons",
    "Đo thị trường, xác định nhóm theo dõi và so sánh có căn cứ",
  ),
  existingFoundation: "theory-description-prediction-and-policy-evidence",
  map: t(
    "Read Chapter 3's historical volume and composition figures before drawing conclusions about individual campaigns. Then use the course extensions on common follow-up, prediction, causal comparisons and network concentration.",
    "Đọc số liệu lịch sử về quy mô và cơ cấu ở chương 3 trước khi kết luận về từng chiến dịch. Sau đó học phần mở rộng của khóa về thời gian theo dõi, dự báo, so sánh nhân quả và mức tập trung trong mạng lưới.",
  ),
  concepts: [
    topic(
      "market-volume-and-unit-of-analysis",
      t(
        "Market volume, activity, and campaign outcomes",
        "Quy mô giao dịch, mức hoạt động và kết quả chiến dịch",
      ),
      chapter(3, "A Global Snapshot: Market Volumes and Growth"),
      t(
        "Compare the measures of market size and composition. Note the periods shown, whose activity they cover, and what they do not count.",
        "So sánh các thước đo quy mô và cơ cấu thị trường. Ghi rõ kỳ số liệu, hoạt động của ai được tính và những gì chưa được đo.",
      ),
      t(
        "Funding volume adds amounts over specified transactions and a period. Campaign count counts projects, and a campaign success rate divides the number meeting a stated outcome by the eligible set. These measures have different units and denominators. None implies that contributors received the promised return or reward.",
        "Quy mô vốn là tổng tiền của các giao dịch được xác định trong một thời kỳ. Số chiến dịch là số dự án; tỷ lệ thành công lấy số chiến dịch đạt kết quả định trước chia cho số chiến dịch đủ điều kiện. Các chỉ tiêu khác nhau về đơn vị và mẫu số. Không chỉ tiêu nào tự chứng minh người góp đã nhận quyền lợi được hứa.",
      ),
      t(
        "Volume can rise because more campaigns receive funding, because a few campaigns raise larger amounts, or because reporting coverage changes. Report volume, count and outcome rates together with their units, dates and model coverage. Use a comparable currency and period before comparing volumes across markets.",
        "Tổng tiền có thể tăng vì nhiều chiến dịch nhận vốn hơn, vì một vài chiến dịch huy động được khoản lớn hơn hoặc vì phạm vi báo cáo thay đổi. Khi trình bày tổng tiền, số chiến dịch và tỷ lệ kết quả, hãy ghi kèm đơn vị, thời kỳ và các mô hình được tính. Cần quy về đơn vị tiền và thời kỳ có thể so sánh trước khi đối chiếu giữa các thị trường.",
      ),
      t(
        "A country-level association is not evidence that a specific intervention improves delivery or credit outcomes. The chapter's historical figures illustrate measurement and composition, not current rankings or a causal benchmark.",
        "Mối liên hệ ở cấp quốc gia không chứng minh một biện pháp cụ thể cải thiện giao hàng hay kết quả tín dụng. Số liệu lịch sử của chương minh họa cách đo và cơ cấu, không phải bảng xếp hạng hiện hành hay chuẩn để kết luận nhân quả.",
      ),
    ),
    topic(
      "common-follow-up-and-comparison",
      t(
        "Cohort eligibility, follow-up, and missing outcomes",
        "Điều kiện vào nhóm, thời gian theo dõi và kết quả còn thiếu",
      ),
      chapter(3, "Market coverage and comparability"),
      t(
        "Use the chapter to notice differences in what a market measure includes. The cohort and follow-up rules here are a course extension at campaign level.",
        "Dùng chương này để nhận ra sự khác nhau về phạm vi của thước đo thị trường. Quy tắc lập nhóm và theo dõi dưới đây là phần mở rộng ở cấp chiến dịch.",
      ),
      t(
        "A cohort is a group defined at entry by a common rule, such as all campaigns launched in a stated period. Follow-up measures elapsed time from a meaningful starting event. A missing result means the result has not been established; it is not equivalent to failure or success.",
        "Nhóm theo dõi được xác định ngay từ đầu bằng cùng một quy tắc, chẳng hạn tất cả chiến dịch mở trong một tháng. Thời gian theo dõi tính từ một sự kiện khởi đầu có ý nghĩa. Kết quả còn thiếu nghĩa là chưa xác định được, không thể xem như thất bại hay thành công.",
      ),
      t(
        "Compare delivery by, for example, the same number of days after campaign close. Keep eligible campaigns with missing observations visible. If each unresolved case could be either success or failure, treating them all as failures and then all as successes gives bounds on the overall rate under those two extreme assignments.",
        "Chẳng hạn, hãy so kết quả giao hàng tại cùng số ngày sau khi chiến dịch đóng. Vẫn ghi rõ các chiến dịch đủ điều kiện mà chưa quan sát được kết quả. Nếu mỗi trường hợp chưa rõ có thể thành công hoặc thất bại, lần lượt giả định tất cả thất bại rồi tất cả thành công để tính hai cận của tỷ lệ chung.",
      ),
      t(
        "A common window fixes unequal opportunity to observe an outcome but does not make two groups comparable in all respects. Applicants, approval standards and reporting behavior can still differ. A claim about policy effects also requires a credible comparison for what would have happened under another policy.",
        "Cùng thời gian theo dõi giúp tránh việc nhóm này có nhiều thời gian ghi nhận kết quả hơn nhóm kia, nhưng chưa làm hai nhóm giống nhau về mọi mặt. Người đăng ký, tiêu chí duyệt và cách báo cáo vẫn có thể khác. Kết luận về tác động chính sách còn cần mốc so sánh đáng tin cậy cho điều có thể xảy ra nếu áp dụng chính sách khác.",
      ),
    ),
  ],
  review: [
    [
      t(
        "An industry's funding volume rises but the count of funded campaigns is unchanged. Name one result you can infer and one you cannot.",
        "Tổng vốn của ngành tăng nhưng số chiến dịch nhận vốn không đổi. Nêu một điều có thể và một điều chưa thể kết luận.",
      ),
      t(
        "At unchanged reporting coverage, average funding per funded campaign rises. This alone does not show that more applicants were funded, delivery improved, or gains were broadly shared.",
        "Nếu phạm vi báo cáo không đổi, vốn bình quân trên chiến dịch đã nhận vốn tăng. Chưa thể kết luận nhiều hồ sơ hơn được cấp vốn, giao hàng tốt hơn hoặc khoản tăng được chia đều.",
      ),
    ],
    [
      t(
        "Two launch groups are 20 and 90 days past closing. Why is a delivery percentage measured today not directly comparable?",
        "Hai nhóm chiến dịch đã đóng 20 ngày và 90 ngày. Vì sao chưa thể so trực tiếp tỷ lệ giao hàng tính đến hôm nay?",
      ),
      t(
        "The groups have different time to complete deliveries. Compare at a common follow-up point or wait until both can be observed through the planned window.",
        "Hai nhóm có thời gian hoàn tất giao hàng khác nhau. Hãy so tại cùng mốc kể từ ngày đóng hoặc đợi đến khi cả hai đủ thời gian theo dõi đã định.",
      ),
    ],
    [
      t(
        "All observed cases were delivered, but some eligible cases have no record. What should the report show?",
        "Mọi trường hợp có dữ liệu đều đã giao, nhưng một số chiến dịch đủ điều kiện chưa có hồ sơ. Báo cáo nên ghi gì?",
      ),
      t(
        "State the observed rate and the coverage separately. Bound the eligible-cohort rate by assigning the missing cases to each extreme. Do not treat complete records alone as the whole cohort.",
        "Báo cáo riêng tỷ lệ trong số quan sát được và tỷ lệ có dữ liệu. Tính khoảng có thể của tỷ lệ toàn nhóm bằng hai giả định cực đoan cho trường hợp thiếu. Không coi nhóm có hồ sơ là toàn bộ nhóm đủ điều kiện.",
      ),
    ],
    [
      t(
        "A model predicts late delivery well. Does that tell you that suspending high-risk campaigns will improve aggregate delivery?",
        "Mô hình dự báo giao trễ tốt. Điều đó có cho biết tạm dừng các chiến dịch rủi ro cao sẽ cải thiện tình hình giao hàng chung không?",
      ),
      t(
        "No. Prediction estimates outcomes under the observed process. Suspension changes who participates, and its effect requires a comparison of outcomes under and without the new policy.",
        "Không. Dự báo ước tính kết quả trong quy trình quan sát được. Tạm dừng làm thay đổi nhóm tham gia; muốn biết tác động cần so kết quả khi có và khi không áp dụng chính sách mới.",
      ),
    ],
  ],
  followUp: t(
    "Choose a figure from Chapter 3 and write one supported comparison and one claim its unit or coverage cannot support. Use the course questions to practice that distinction for a campaign cohort.",
    "Chọn một hình ở chương 3 và viết một so sánh có căn cứ, rồi nêu một kết luận mà đơn vị hoặc phạm vi số liệu của hình không cho phép. Dùng các câu luyện tập trên để áp dụng cách phân biệt đó cho nhóm chiến dịch.",
  ),
});
