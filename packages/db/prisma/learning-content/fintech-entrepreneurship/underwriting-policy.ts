import { fintechLesson, source, sources, t } from "./model";

export const underwritingPolicy = [
  fintechLesson({
    key: "turn-credit-policy-into-ordered-decisions",
    title: t(
      "Write a credit policy that tells reviewers what to do next",
      "Viết chính sách tín dụng để người thẩm định biết bước tiếp theo",
    ),
    concept: t(
      "A credit policy specifies the customers a product serves, limits the exposure it is prepared to take, and defines who can decide. An eligibility gate is a mandatory condition. A risk threshold sets the minimum or maximum accepted for a defined measure. A referral sends an uncertain case for further work, not for automatic approval. A recommendation from software is not authority to commit or disburse funds.",
      "Chính sách tín dụng xác định sản phẩm phục vụ nhóm khách nào, chấp nhận dư nợ đến mức nào và ai được quyết. Điều kiện bắt buộc phải đạt thì hồ sơ mới đi tiếp. Ngưỡng rủi ro đặt mức tối thiểu hoặc tối đa cho một chỉ số cụ thể. Chuyển rà soát là gửi hồ sơ chưa rõ để kiểm thêm, không phải tự động duyệt. Đề xuất của phần mềm không phải quyền cam kết cho vay hay giải ngân.",
    ),
    method: t(
      "Write the checks in order. Verify scope, required records and permitted access first. Use dated cash-flow evidence for a capacity rule. Check the amount and group exposure limit before routing to an authorized reviewer. Define what counts as incomplete, what fails a hard condition, what can be referred, and how to communicate the next step. Store the policy version and the evidence used instead of recording only a score.",
      "Xếp bước kiểm theo thứ tự. Trước hết kiểm hồ sơ có thuộc phạm vi, đủ chứng từ bắt buộc và có quyền dùng dữ liệu không. Dùng chứng từ thu chi có ngày để xét khả năng trả nợ. Kiểm số tiền và giới hạn dư nợ nhóm trước khi chuyển người có thẩm quyền. Nêu rõ khi nào thiếu hồ sơ, khi nào không đạt điều kiện bắt buộc, trường hợp nào cần rà thêm và thông báo bước tiếp theo ra sao. Lưu phiên bản chính sách và chứng từ đã dùng, không chỉ lưu điểm.",
    ),
    worked: t(
      "A fictional pilot requires three complete months of permitted operating records, a stressed DSCR of at least 1.15, and a maximum 25 million VND request. A shop asks for 20 million and looks strong in two months, but there is no third statement. Record 'awaiting evidence' and explain what is missing; do not approve from the shorter window. If the third statement arrives and the stressed ratio is 1.08, record failure to meet the capacity rule. Distinguish the two outcomes so the merchant knows whether a missing document or a result needs to be addressed.",
      "Đợt thử giả định yêu cầu đủ ba tháng hồ sơ vận hành được phép dùng, hệ số trả nợ trong kịch bản bất lợi ít nhất 1,15 và khoản đề nghị tối đa 25 triệu đồng. Một quầy xin 20 triệu, kết quả hai tháng có vẻ tốt nhưng thiếu sao kê tháng thứ ba. Ghi ‘chờ bổ sung hồ sơ’ và nêu thiếu gì, không duyệt dựa trên kỳ ngắn hơn. Nếu nhận được sao kê thứ ba và hệ số bất lợi chỉ là 1,08, ghi không đạt điều kiện trả nợ. Tách hai kết quả để chủ quầy biết cần bổ sung chứng từ hay xử lý kết quả thẩm định.",
    ),
    variation: t(
      "A request within limits today may breach a group cap when another approved commitment is counted. For a decision on new commitments, include the exposure specified by the policy, not only balances already disbursed. Recheck before the actual approval.",
      "Khoản đề nghị hôm nay có thể nằm trong trần nhưng sẽ vượt nếu tính thêm cam kết đã duyệt cho cùng nhóm. Khi xét cam kết mới, dùng cách tính dư nợ đã ghi trong chính sách, không chỉ lấy khoản đã giải ngân. Kiểm lại ngay trước lúc duyệt.",
    ),
    practice: [
      t(
        "A workshop policy requires four complete weeks of records, stressed DSCR of at least 1.20 and a request of at most 18 million VND. Files are handled in that order. A: three weeks, 1.38 provisional, 14 million. B: four weeks, 1.12, 12 million. C: four weeks, 1.26, 17 million. D: four weeks, 1.30, 21 million. Write the next action and reason for each. A screen pass sends the file to a separate approver; it does not disburse anything.",
        "Chính sách bài tập yêu cầu đủ bốn tuần hồ sơ, hệ số trả nợ bất lợi từ 1,20 và khoản đề nghị tối đa 18 triệu đồng. Xét đúng thứ tự đó. A: ba tuần, hệ số tạm tính 1,38, xin 14 triệu. B: bốn tuần, 1,12, xin 12 triệu. C: bốn tuần, 1,26, xin 17 triệu. D: bốn tuần, 1,30, xin 21 triệu. Với từng hồ sơ, ghi bước tiếp theo và lý do. Qua sàng lọc chỉ là chuyển người duyệt riêng, chưa giải ngân.",
      ),
      t(
        "A awaits week four; the provisional ratio cannot override missing evidence. B fails the stress capacity threshold. C can go to the authorized reviewer because it meets the three screens. D fails the amount limit at the requested size. If D submits a smaller request, verify the revised schedule and ratio instead of reusing the old result as an approval.",
        "A chờ hồ sơ tuần thứ tư; hệ số tạm tính không thay được chứng từ còn thiếu. B không đạt ngưỡng trả nợ bất lợi. C đạt ba điều kiện nên được chuyển người có thẩm quyền. D vượt trần ở số tiền đang đề nghị. Nếu D xin khoản nhỏ hơn, kiểm lại lịch và hệ số mới, không lấy kết quả cũ làm quyết định duyệt.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, principles 4 and 6: credit granting and approval",
      t(
        "Separate the published bank principles from this lesson's made-up ratios and limits.",
        "Tách nguyên tắc dành cho ngân hàng khỏi hệ số và giới hạn giả định trong bài.",
      ),
    ),
    check: [
      t(
        "Which result should a system record if a mandatory financial statement is missing but two available statements give a strong ratio?",
        "Thiếu sao kê tài chính bắt buộc nhưng hai sao kê đang có cho hệ số cao. Hệ thống nên ghi kết quả nào?",
      ),
      t(
        "Evidence incomplete; identify the missing statement and do not approve on a provisional ratio.",
        "Chưa đủ chứng từ; nêu sao kê còn thiếu và không duyệt bằng hệ số tạm tính.",
      ),
      t(
        "Approved because the provisional ratio is already above the floor.",
        "Đã duyệt vì hệ số tạm tính vượt ngưỡng.",
      ),
      t(
        "Confirmed poor repayment performance because a file is missing.",
        "Đã xác nhận trả nợ kém vì thiếu tệp.",
      ),
    ],
    explanation: t(
      "Missing evidence prevents the required comparison. It is neither a positive approval result nor proof of past delinquency.",
      "Thiếu chứng từ thì chưa làm được phép so bắt buộc. Đó không phải kết quả duyệt, cũng không phải bằng chứng từng trả chậm.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "manual-referral-is-not-a-policy-override",
    title: t(
      "Handle incomplete evidence and exceptions differently",
      "Xử lý thiếu chứng từ khác với cho phép ngoại lệ",
    ),
    concept: t(
      "A referral asks someone to resolve missing or conflicting evidence. An override is an explicit decision to depart from a rule that policy allows to be overridden. An override does not change the measured input or make the original rule pass. Hard limits must not be waived. Consistent review means equivalent facts are examined under the same standards, not that every group must produce the same observed approval rate.",
      "Chuyển rà soát là nhờ người có trách nhiệm làm rõ chứng từ thiếu hoặc mâu thuẫn. Ngoại lệ là quyết định cho phép đi khác một quy tắc mà chính sách cho phép linh hoạt. Cho ngoại lệ không làm đổi số đã đo hay biến tiêu chí cũ thành đạt. Không được bỏ qua giới hạn bắt buộc. Rà nhất quán là xét tình huống tương đương theo cùng tiêu chuẩn, không phải ép mọi nhóm có cùng tỷ lệ duyệt.",
    ),
    method: t(
      "Define evidence and authorized substitutes in advance. Retain the rule outcome, written reason, decision owner, evidence date and follow-up on any permitted exception. Review referrals and overrides by source or segment to identify possible disparities in access to evidence. Investigate whether recorded inputs and review processes differ before deciding why a pattern appeared. Use synthetic identifiers in course examples.",
      "Quy định chứng từ và cách thay thế được chấp nhận từ trước. Với ngoại lệ được phép, lưu kết quả theo quy tắc gốc, lý do bằng văn bản, người quyết, ngày chứng từ và việc theo dõi. Xem hồ sơ chuyển rà và ngoại lệ theo từng nguồn hoặc nhóm khách để phát hiện khác biệt về khả năng cung cấp chứng từ. Trước khi kết luận nguyên nhân, kiểm đầu vào ghi nhận và cách rà có khác nhau không. Trong khóa học chỉ dùng mã giả lập.",
    ),
    worked: t(
      "Two kinds of shops submit 20 files each. In group A, two files lack the standard export; in group B, nine lack it. That is 10% versus 45%, a 35 percentage-point gap in missingness. The team discovers that one supported provider issues a weekly summary instead of the requested daily extract. Check whether the summary is a permitted and equally useful substitute, then review how often files from each source can complete the process. Do not treat a missing daily export as evidence a particular borrower cannot pay.",
      "Hai nhóm quầy mỗi nhóm nộp 20 hồ sơ. Nhóm A có hai hồ sơ thiếu tệp chuẩn; nhóm B có chín. Tỷ lệ là 10% so với 45%, chênh 35 điểm phần trăm về thiếu chứng từ. Nhóm phát hiện một nhà cung cấp đang dùng chỉ xuất bảng tổng hợp tuần thay vì tệp ngày được yêu cầu. Kiểm bảng tuần có phải chứng từ thay thế được phép và đủ giá trị không, rồi xem hồ sơ từng nguồn hoàn tất quy trình với tỷ lệ nào. Không coi thiếu tệp ngày là bằng chứng một chủ quầy không thể trả nợ.",
    ),
    variation: t(
      "A policy may allow an independent reviewer to accept a verified substitute but not a higher loan amount than the hard cap. Accepting the substitute under the stated conditions is ordinary policy application. Waiving an amount that cannot be waived is a policy violation, even if the reviewer is a manager.",
      "Chính sách có thể cho người rà độc lập chấp nhận chứng từ thay thế đã xác minh, nhưng không cho duyệt khoản cao hơn trần bắt buộc. Nhận chứng từ thay thế đúng điều kiện là áp dụng chính sách bình thường. Bỏ trần không được miễn vẫn là vi phạm, dù người rà là quản lý.",
    ),
    practice: [
      t(
        "A pilot accepts a verified bank statement instead of the standard export. Only a named independent reviewer can allow a discretionary timing exception. The exposure cap cannot be waived. R01 submits the permitted statement; R02 misses a discretionary submission window and provides a dated reason; R03 exceeds the cap. Describe the next action and what should be recorded for each. Do not assume the reviewer's decision in R02.",
        "Đợt thử chấp nhận sao kê ngân hàng đã xác minh thay tệp chuẩn. Chỉ người rà độc lập được chỉ định mới có thể cho ngoại lệ về thời hạn. Trần dư nợ không được miễn. R01 nộp sao kê được phép; R02 trễ hạn thuộc diện có thể xem xét và nêu lý do kèm ngày; R03 vượt trần. Nêu bước tiếp theo và nội dung cần ghi cho từng hồ sơ. Không giả định trước quyết định đối với R02.",
      ),
      t(
        "R01 follows the normal route after confirming the statement and documenting its source; no override was used. Send R02 to the independent reviewer and keep the original deadline, reason, evidence and pending status. If allowed, record the decision owner, scope and follow-up. R03 cannot proceed at that amount; record the hard cap and the measured amount without altering either value.",
        "R01 đi theo quy trình thường sau khi xác minh sao kê và ghi nguồn; chưa dùng ngoại lệ. Chuyển R02 cho người rà độc lập, giữ hạn ban đầu, lý do, chứng từ và trạng thái chờ. Nếu được cho ngoại lệ, ghi người quyết, phạm vi và việc theo dõi. R03 không đi tiếp với số tiền đó; ghi trần bắt buộc và số tiền đã xét, không sửa hai số.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraphs 10.76–10.79: controls and exceptions",
      t(
        "Find why the reporting process needs to retain breaches rather than simply reporting the eventual outcome.",
        "Tìm lý do phải giữ thông tin vi phạm, không chỉ báo kết quả sau cùng.",
      ),
    ),
    check: [
      t(
        "An authorized reviewer accepts a substitute explicitly listed in the policy. How should the case be classified?",
        "Người có thẩm quyền nhận chứng từ thay thế đã ghi rõ trong chính sách. Nên phân loại hồ sơ thế nào?",
      ),
      t(
        "Policy-compliant evidence substitution, with the source and verification recorded.",
        "Thay chứng từ đúng chính sách, có ghi nguồn và cách xác minh.",
      ),
      t(
        "An approved override of a hard limit.",
        "Ngoại lệ đã duyệt đối với giới hạn bắt buộc.",
      ),
      t(
        "A missing document that must always be filled with zero.",
        "Chứng từ còn thiếu và luôn phải điền 0.",
      ),
    ],
    explanation: t(
      "Using an approved substitute follows the existing rule. An override is needed only for a permitted departure, which must be documented separately.",
      "Dùng chứng từ thay thế được duyệt là làm đúng quy tắc hiện có. Chỉ khi đi khác quy tắc trong phạm vi được phép mới là ngoại lệ và phải ghi riêng.",
    ),
    minutes: 22,
  }),
];
