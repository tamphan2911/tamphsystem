import { fintechLesson, source, sources, t } from "./model";

export const monitoringDiagnostics = [
  fintechLesson({
    key: "distinguish-accounts-in-arrears-from-exposure-in-arrears",
    title: t(
      "Count affected borrowers and measure the balance at risk",
      "Đếm khoản vay quá hạn và đo dư nợ liên quan",
    ),
    concept: t(
      "A count-based rate answers how widespread an issue is across loans. An exposure-weighted rate asks what fraction of outstanding principal sits in affected loans. The amount actually past due is smaller than the entire outstanding principal whenever only part of the loan is due. All three can describe the same portfolio; they are not interchangeable.",
      "Tỷ lệ theo số khoản cho biết tình trạng quá hạn phổ biến đến đâu. Tỷ lệ theo dư nợ cho biết bao nhiêu phần dư nợ gốc nằm ở các khoản có quá hạn. Số tiền thực sự đã quá hạn có thể nhỏ hơn toàn bộ dư nợ gốc vì mới đến hạn một phần. Ba chỉ số có thể cùng mô tả một danh mục, nhưng không thay thế cho nhau.",
    ),
    method: t(
      "Use the same reporting cutoff and a stated eligibility rule. Here, treat an account as late when a verified amount remains unpaid after its due date. Count late accounts and divide by eligible accounts; sum their outstanding principal and divide by eligible principal. Separately sum only overdue amounts. Record unresolved statuses before interpreting any rate as a full-portfolio result.",
      "Dùng cùng mốc chốt báo cáo và nêu rõ khoản nào được tính. Trong bài này, một khoản được ghi quá hạn nếu sổ đã xác minh còn tiền chưa trả sau ngày đến hạn. Lấy số khoản quá hạn chia tổng số khoản đủ điều kiện; lấy dư nợ gốc của chúng chia tổng dư nợ gốc của cùng nhóm. Tính riêng tổng số tiền thực sự quá hạn. Ghi rõ tình trạng chưa xác minh trước khi diễn giải tỷ lệ như kết quả của cả danh mục.",
    ),
    worked: t(
      "Ten loans are eligible and all statuses are verified. One loan is late, with 24 million VND outstanding. Eligible principal totals 80 million VND. Only 3 million of the late loan is currently past due. The rates are 1/10 = 10% by count and 24/80 = 30% by exposure. The overdue cash to reconcile is 3 million, not 24 million.",
      "Có mười khoản đủ điều kiện và đã rõ trạng thái. Một khoản quá hạn có dư nợ 24 triệu đồng; cả nhóm có dư nợ 80 triệu. Chỉ 3 triệu của khoản đó thực sự đã quá hạn. Tỷ lệ theo số khoản là 1/10 = 10%; tỷ lệ theo dư nợ là 24/80 = 30%. Số tiền quá hạn cần đối chiếu là 3 triệu, không phải 24 triệu.",
    ),
    variation: t(
      "If the late loan has a small balance, the count rate can stay the same while the exposure-weighted rate drops. Confirm whether a dashboard labeled 'arrears' includes the whole outstanding balance of each late loan or only overdue installments.",
      "Nếu khoản quá hạn có dư nợ nhỏ, tỷ lệ theo số khoản có thể giữ nguyên trong khi tỷ lệ theo dư nợ giảm. Với báo cáo chỉ ghi ‘quá hạn’, hãy kiểm xem báo cáo cộng toàn bộ dư nợ của khoản chậm trả hay chỉ cộng phần đã đến hạn mà chưa trả.",
    ),
    practice: [
      t(
        "Twenty loans totaling 300 million VND are eligible and verified. Three loans are late. Their balances are 18, 35 and 7 million; their overdue amounts are 1, 4 and 2 million. Calculate the two rates and overdue cash. Which measure would you use to estimate how many cases need individual review?",
        "Có 20 khoản vay đủ điều kiện, đã xác minh, tổng dư nợ 300 triệu đồng. Ba khoản quá hạn có dư nợ lần lượt 18, 35 và 7 triệu; số tiền quá hạn tương ứng là 1, 4 và 2 triệu. Tính hai tỷ lệ và tổng tiền quá hạn. Dùng số nào để ước lượng số hồ sơ cần xem riêng?",
      ),
      t(
        "There are three cases to review, or 3/20 = 15% of the roster. They account for (18 + 35 + 7)/300 = 20% of eligible principal. Only 1 + 4 + 2 = 7 million VND is past due. Use the count for workload and the principal share to see how much exposure is tied to the affected accounts.",
        "Cần xem riêng ba hồ sơ, tức 3/20 = 15% danh sách. Dư nợ của ba khoản chiếm (18 + 35 + 7)/300 = 20% dư nợ đủ điều kiện. Chỉ 1 + 4 + 2 = 7 triệu đồng thực sự quá hạn. Dùng số hồ sơ để tính khối lượng xử lý, dùng tỷ trọng dư nợ để biết quy mô khoản vay liên quan.",
      ),
    ],
    check: [
      t(
        "The only late loan has a balance of 12 million VND and just 2 million overdue. The eligible principal is 60 million. What is the exposure share tied to late loans?",
        "Khoản vay quá hạn duy nhất có dư nợ 12 triệu đồng, chỉ 2 triệu đã quá hạn. Tổng dư nợ đủ điều kiện là 60 triệu. Tỷ trọng dư nợ nằm ở các khoản quá hạn là bao nhiêu?",
      ),
      t(
        "20%, using the affected loan's full balance.",
        "20%, tính theo toàn bộ dư nợ của khoản có quá hạn.",
      ),
      t(
        "About 3.3%, based on overdue cash alone.",
        "Khoảng 3,3%, chỉ dựa trên số tiền quá hạn.",
      ),
      t(
        "100%, since there is only one late loan.",
        "100%, vì chỉ có một khoản quá hạn.",
      ),
    ],
    explanation: t(
      "The exposure share uses 12 divided by 60. Dividing 2 by 60 answers a separate overdue-amount question.",
      "Tỷ trọng dư nợ dùng 12 chia 60. Lấy 2 chia 60 trả lời câu hỏi khác về riêng số tiền quá hạn.",
    ),
    minutes: 21,
  }),
  fintechLesson({
    key: "explain-a-cohort-change-with-a-common-mix",
    title: t(
      "Did repayment improve, or did the loan mix change?",
      "Khách trả nợ tốt hơn hay cơ cấu khoản vay đã đổi?",
    ),
    concept: t(
      "A portfolio rate is a weighted average of its subgroup rates. It can improve because the share of a lower-risk subgroup grew, even while repayment worsened within every subgroup. Choosing one common mix lets you compare what the rates would be if each subgroup had the same weight at both dates. It is a descriptive comparison, not proof that a decision caused the change.",
      "Tỷ lệ chung là trung bình có trọng số của tỷ lệ từng nhóm. Tỷ lệ chung có thể đẹp lên vì nhóm ít rủi ro chiếm tỷ trọng lớn hơn, dù tình trạng trả chậm xấu đi trong từng nhóm. Dùng một cơ cấu chung để xem nếu mỗi nhóm có cùng trọng số ở hai kỳ thì kết quả ra sao. Đây là cách mô tả, không chứng minh một quyết định đã gây ra chênh lệch.",
    ),
    method: t(
      "Align the cohort age and definitions first, then tabulate late and total counts by a meaningful group. Show the crude rate and the subgroup rates. Pick and state a reference mix before multiplying each subgroup rate by its reference share. Do not fill an empty subgroup with zero: disclose that the comparable rate is not supported for that group.",
      "Trước hết, thống nhất tuổi khoản vay và định nghĩa trả chậm. Lập bảng số chậm và tổng số theo nhóm có ý nghĩa. Báo tỷ lệ chung và tỷ lệ từng nhóm. Chọn rồi ghi rõ cơ cấu tham chiếu, sau đó nhân tỷ lệ của mỗi nhóm với tỷ trọng tham chiếu tương ứng. Nếu một nhóm không có quan sát, đừng điền tỷ lệ 0; hãy ghi rõ chưa đủ dữ liệu để so nhóm đó.",
    ),
    worked: t(
      "At day 30, the first pilot has 16 late out of 80 relying on one platform and 1 out of 20 with independent payment sources: 17/100 overall. The next pilot has 5/20 and 8/80 late, respectively: 13/100 overall. Both groups worsen, from 20% to 25% and from 5% to 10%. With a 50/50 reference mix, the first rate is 12.5% and the second is 17.5%. The lower raw rate does not support the claim 'both groups improved.'",
      "Ở ngày thứ 30, đợt đầu có 16/80 khoản chậm trong nhóm phụ thuộc một nền tảng và 1/20 trong nhóm có nguồn thanh toán độc lập: chung là 17/100. Đợt sau tương ứng 5/20 và 8/80: chung là 13/100. Cả hai nhóm đều xấu đi, từ 20% lên 25% và từ 5% lên 10%. Nếu cho hai nhóm trọng số ngang nhau, đợt đầu là 12,5%, đợt sau là 17,5%. Không thể dùng tỷ lệ chung thấp hơn để kết luận cả hai nhóm đã cải thiện.",
    ),
    variation: t(
      "Using the earlier pilot's mix rather than 50/50 gives a different level but the same direction here because each subgroup worsened. If the directions differ across groups, the common weights can affect the direction too. State the weights so the reader can reproduce the comparison.",
      "Dùng cơ cấu đợt đầu thay vì chia đôi sẽ cho mức khác, nhưng trong bài này chiều thay đổi vẫn vậy vì cả hai nhóm đều xấu đi. Nếu các nhóm thay đổi ngược chiều nhau, chọn trọng số khác có thể đổi cả chiều so sánh. Hãy ghi trọng số để người đọc tính lại được.",
    ),
    practice: [
      t(
        "At day 30, pilot 1 records 9/60 late in group X and 2/40 in group Y. Pilot 2 records 4/20 late in X and 8/80 in Y. Status is known for every loan. Compute the raw rates and the two comparison rates using pilot 1's 60/40 mix. What should a risk memo report?",
        "Ở ngày thứ 30, đợt 1 có 9/60 khoản chậm ở nhóm X và 2/40 ở nhóm Y. Đợt 2 lần lượt có 4/20 và 8/80. Mọi khoản đều đã rõ trạng thái. Tính tỷ lệ chung quan sát được, rồi tính tỷ lệ hai đợt nếu cùng dùng cơ cấu 60/40 của đợt 1. Ghi chú quản trị rủi ro nên nói gì?",
      ),
      t(
        "Raw rates are 11% and 12%. Within X the rate rises from 15% to 20%; within Y it rises from 5% to 10%. On the 60/40 mix the rates are 11% and 16%. The change in mix softened the rise in the raw rate; the comparison alone does not identify a cause.",
        "Tỷ lệ chung là 11% và 12%. Trong X, tỷ lệ tăng từ 15% lên 20%; trong Y tăng từ 5% lên 10%. Theo cùng cơ cấu 60/40, tỷ lệ hai đợt là 11% và 16%. Thay đổi cơ cấu làm mức tăng của tỷ lệ chung trông nhỏ hơn; riêng phép so này chưa xác định được nguyên nhân.",
      ),
    ],
    check: [
      t(
        "Each subgroup gets worse, but the portfolio rate improves. What is the next useful comparison?",
        "Từng nhóm đều xấu đi nhưng tỷ lệ chung lại đẹp lên. Nên so thêm gì?",
      ),
      t(
        "Compare the rates with the same subgroup weights at both dates.",
        "Tính lại tỷ lệ hai kỳ với cùng trọng số cho từng nhóm.",
      ),
      t(
        "Ignore subgroup rates because portfolio totals are always decisive.",
        "Bỏ qua tỷ lệ từng nhóm vì tổng danh mục luôn quyết định.",
      ),
      t(
        "Treat the change in the raw rate as a causal estimate.",
        "Coi chênh lệch tỷ lệ chung là ước lượng tác động nhân quả.",
      ),
    ],
    explanation: t(
      "A common mix separates the effect of changing subgroup weights from the change in subgroup outcomes, without attributing causality.",
      "Dùng cùng cơ cấu giúp tách phần do đổi trọng số khỏi thay đổi kết quả bên trong từng nhóm, nhưng không quy kết nguyên nhân.",
    ),
    minutes: 25,
  }),
  fintechLesson({
    key: "turn-an-early-warning-into-a-review-not-a-default-label",
    title: t(
      "From early warning to a documented review",
      "Từ tín hiệu cảnh báo sớm đến hồ sơ rà soát",
    ),
    concept: t(
      "An early warning is a signal to verify changed circumstances, such as repeated unexplained delays in a merchant's settlement. It is not a missed installment or a default finding. A watchlist is a way to prioritize follow-up; it needs a reason, an owner, and a next review date so cases do not stay open indefinitely.",
      "Cảnh báo sớm là tín hiệu cần xác minh tình hình đã thay đổi hay chưa, chẳng hạn tiền về chậm nhiều lần mà chưa rõ lý do. Nó không đồng nghĩa khách đã trễ một kỳ trả hay đã vỡ nợ. Danh sách theo dõi giúp ưu tiên xử lý; mỗi trường hợp cần có lý do, người phụ trách và ngày xem lại để không bị treo vô hạn.",
    ),
    method: t(
      "Log the dated signal with its source and whether it is verified. Confirm it through a source already permitted for that purpose, check the terms and due dates, and assign an owner to decide whether enhanced monitoring is warranted. List what would clear the warning and what would escalate it. Keep new monitoring evidence separate from the original contract and repayment history.",
      "Ghi tín hiệu kèm ngày, nguồn và mức độ xác minh. Kiểm lại bằng nguồn đã được phép dùng cho mục đích này, so điều khoản và ngày đến hạn, rồi giao người quyết định có cần theo dõi sát hơn không. Ghi điều kiện gỡ cảnh báo và khi nào phải chuyển cấp xử lý. Không dùng bằng chứng mới để ghi đè hợp đồng hay lịch sử trả nợ.",
    ),
    worked: t(
      "A payment provider sends no settlement file for Tuesday, but Wednesday's bank record shows the expected payout on time. Record a file-delivery incident and ask the provider to restore the missing statement; do not call it a missed debt installment. If two subsequent verified merchant settlements arrive late while payment obligations keep the old dates, ask the assigned reviewer to reassess near-term cash and document the next check.",
      "Nhà cung cấp không gửi tệp đối soát thứ Ba, nhưng giao dịch ngân hàng thứ Tư xác nhận tiền dự kiến vẫn về đúng hạn. Ghi sự cố thiếu tệp và yêu cầu bổ sung bảng kê, không coi đó là chậm trả nợ. Nếu sau đó xác minh thêm hai lần tiền của quầy về chậm trong khi ngày trả nợ không đổi, đề nghị người phụ trách đánh giá lại tiền dùng được trong ngắn hạn và ghi ngày kiểm tiếp.",
    ),
    variation: t(
      "A verified unpaid installment after its due date requires the contractual delinquency workflow. Keep that outcome separate from an early signal; do not keep downgrading or clearing the contractual status solely because an alert changed.",
      "Nếu đã xác minh một khoản đến hạn vẫn chưa trả, xử lý theo quy trình quá hạn và hợp đồng. Tách kết quả này khỏi cảnh báo sớm; đừng đổi hoặc gỡ trạng thái quá hạn chỉ vì cảnh báo đã thay đổi.",
    ),
    practice: [
      t(
        "After two provider outages, a merchant's expected receipts are 8 million VND. The bank confirms 6 million, and the remaining 2 million is still under reconciliation. A debt payment is not due until next week. Write a watchlist entry with the correct current status, the evidence to request, an owner, and a review trigger.",
        "Sau hai lần hệ thống nhà cung cấp gián đoạn, quầy dự kiến nhận 8 triệu đồng. Ngân hàng xác nhận 6 triệu; 2 triệu còn lại đang đối chiếu. Kỳ trả nợ phải đến tuần sau. Viết ghi chú theo dõi gồm trạng thái hiện tại, chứng từ cần bổ sung, người phụ trách và khi nào kiểm lại.",
      ),
      t(
        "Example: 'Outstanding reconciliation: 2 million VND not yet matched; no installment is overdue. Servicing analyst checks the provider settlement references against bank receipts by tomorrow, using approved records. If still unmatched, refer to the reviewer for a current cash assessment before the due date; record any later missed payment separately.'",
        "Ví dụ: ‘Còn 2 triệu đồng chưa đối chiếu được; chưa kỳ trả nợ nào quá hạn. Nhân viên theo dõi khoản vay dùng hồ sơ được phép để so mã giao dịch nhà cung cấp với tiền vào ngân hàng trước hết ngày mai. Nếu vẫn chưa khớp, chuyển người rà soát đánh giá tiền dùng được trước hạn; nếu sau này phát sinh chậm trả thì ghi riêng.’",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraphs 10.54–10.55 and 10.59: monitoring responsibilities and early deterioration",
      t(
        "Find the distinct responsibilities for detecting changes and acting on them. Use them as a bank benchmark, not as startup rules.",
        "Xác định trách nhiệm phát hiện thay đổi và trách nhiệm xử lý. Đọc như chuẩn tham chiếu cho ngân hàng, không coi đó là quy định áp thẳng cho doanh nghiệp khởi nghiệp.",
      ),
    ),
    check: [
      t(
        "A delayed report creates a warning, but the verified debt installment is not yet due. What should the team do?",
        "Báo cáo gửi chậm làm phát sinh cảnh báo, nhưng kỳ trả nợ đã xác minh chưa đến hạn. Nhóm nên làm gì?",
      ),
      t(
        "Record and verify the warning without marking a missed installment.",
        "Ghi và xác minh cảnh báo, chưa ghi nhận trễ kỳ trả nợ.",
      ),
      t(
        "Record the loan as defaulted because a source was late.",
        "Ghi khoản vay đã vỡ nợ vì nguồn báo cáo gửi muộn.",
      ),
      t(
        "Change the contract due date as part of clearing the warning.",
        "Đổi hạn trả trong hợp đồng để gỡ cảnh báo.",
      ),
    ],
    explanation: t(
      "Warning evidence directs follow-up. A delinquency classification requires the actual due date and evidence of unpaid cash.",
      "Cảnh báo giúp chọn việc cần kiểm. Muốn ghi quá hạn phải có ngày đến hạn thực tế và bằng chứng còn tiền chưa trả.",
    ),
    minutes: 22,
  }),
];
