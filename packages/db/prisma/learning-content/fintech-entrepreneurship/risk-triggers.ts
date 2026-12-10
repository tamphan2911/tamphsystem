import { fintechLesson, source, sources, t } from "./model";

export const riskTriggers = [
  fintechLesson({
    key: "distinguish-arrears-from-an-unverified-payment",
    title: t(
      "Separate arrears, partial payments and missing records",
      "Phân biệt trả chậm, trả thiếu và chưa rõ giao dịch",
    ),
    concept: t(
      "Arrears are amounts contractually due but not paid at the reporting cutoff. Days past due (DPD) measures elapsed days since an unpaid obligation became due, under a stated convention. A receipt missing from a feed is not necessarily a missed payment. A partial payment reduces the overdue amount but does not necessarily reset its age. Rescheduling a contract is different from overwriting the historical ledger.",
      "Nợ quá hạn là khoản đã đến hạn theo hợp đồng nhưng chưa trả tại mốc báo cáo. Số ngày quá hạn (DPD) là số ngày từ hạn của khoản còn thiếu đến ngày báo cáo, theo quy ước đã nêu. Không thấy giao dịch trong nguồn chưa chắc khách chưa trả. Trả một phần làm giảm số tiền còn quá hạn nhưng không tự động làm lại số ngày từ đầu. Điều chỉnh lịch hợp đồng khác với sửa đè sổ đã ghi.",
    ),
    method: t(
      "In this exercise, apply verified receipts to the oldest due installment first and measure calendar days after its due date. Count only amounts due by the cutoff; a future installment is not arrears. If there is a report of payment without reconciliation, keep the recorded balance based on verified amounts and label the customer status unresolved for follow-up. Inspect the receipts before classifying the customer as late or sending an adverse notice.",
      "Trong bài này, phân khoản thu đã xác minh vào kỳ đến hạn cũ nhất trước, rồi đếm số ngày lịch sau hạn của khoản còn thiếu. Chỉ tính khoản đã đến hạn tại mốc báo cáo; kỳ tương lai chưa phải nợ quá hạn. Nếu có báo đã trả nhưng chưa đối chiếu, giữ số còn nợ theo khoản thu đã xác minh, đồng thời ghi trạng thái khách là chưa rõ để kiểm tra. Rà chứng từ trước khi kết luận khách trả chậm hoặc gửi thông báo bất lợi.",
    ),
    worked: t(
      "A loan has a 3 million VND installment due on day 8 and another 2 million due on day 18. At the end of day 14, a verified 1 million has been applied to the first installment. The verified overdue amount is 2 million VND at 6 DPD. The 2 million due on day 18 does not enter arrears yet. If the borrower reports another bank transfer, that payment remains unresolved until verified; document it rather than quietly treating it as received or ignoring the report.",
      "Một khoản vay đến hạn 3 triệu đồng ngày 8, thêm 2 triệu ngày 18. Cuối ngày 14, đã xác minh 1 triệu được phân vào kỳ đầu. Theo sổ đã xác minh, còn quá hạn 2 triệu đồng với 6 ngày quá hạn. Khoản 2 triệu đến hạn ngày 18 chưa tính. Nếu khách báo đã chuyển thêm, ghi giao dịch chưa rõ đến khi đối chiếu được; không âm thầm coi đã nhận cũng không bỏ qua lời báo.",
    ),
    variation: t(
      "Once the oldest installment is fully satisfied by verified receipts, check the next unpaid installment and its actual due date. If the payment feed was incomplete, retain the corrected report and the earlier snapshot with a note explaining why they differ.",
      "Khi đã xác minh kỳ cũ được trả đủ, kiểm kỳ chưa trả tiếp theo và ngày đến hạn thực sự. Nếu nguồn giao dịch trước đó bị thiếu, giữ cả báo cáo đã sửa lẫn bản tại thời điểm cũ, kèm lý do hai bản khác nhau.",
    ),
    practice: [
      t(
        "At the end of day 22, a loan has installments of 2 million VND due day 10 and 3 million due day 20. Verified receipts total 3 million. A pending receipt of 2 million appears only in a customer message. Allocate the verified amounts and report the remaining verified arrears, DPD and follow-up. If the pending 2 million is confirmed and applied as received by day 22, what changes?",
        "Cuối ngày 22, một khoản vay có hai kỳ: 2 triệu đồng đến hạn ngày 10 và 3 triệu đến hạn ngày 20. Đã xác minh thu 3 triệu. Khách nhắn đã chuyển thêm 2 triệu nhưng chưa đối chiếu. Phân số đã xác minh rồi ghi dư quá hạn theo sổ, số ngày quá hạn và việc cần làm. Nếu xác nhận đã nhận 2 triệu trước hoặc trong ngày 22 và phân vào khoản vay, kết quả thay đổi thế nào?",
      ),
      t(
        "Apply 2 million to day 10 and 1 million to day 20. That leaves 2 million VND outstanding on the second installment, at 2 DPD in the verified ledger. Do not classify the customer as definitely late while the additional transfer is unresolved; request a reference and reconcile it. If it is confirmed for the cutoff and allocated, arrears fall to zero and no outstanding installment has positive DPD at day 22.",
        "Phân 2 triệu vào kỳ ngày 10, 1 triệu vào kỳ ngày 20. Theo sổ đã xác minh, kỳ thứ hai còn thiếu 2 triệu đồng và quá hạn 2 ngày. Chưa kết luận chắc chắn khách trả chậm khi khoản chuyển thêm còn chưa rõ; xin mã giao dịch và đối chiếu. Nếu xác nhận tiền đã về tại mốc báo cáo và phân đúng, số quá hạn về 0 và không còn kỳ chưa trả có số ngày quá hạn dương ở ngày 22.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraphs 10.53–10.55: credit monitoring",
      t(
        "Identify why records and the status of payments both matter. The day-count convention used here is purely for the exercise.",
        "Xác định vì sao phải theo dõi cả chứng từ lẫn tình trạng trả nợ. Cách đếm ngày ở đây chỉ dùng cho bài tập.",
      ),
    ),
    check: [
      t(
        "An installment of 4 million VND due five days ago has a verified receipt of 1 million applied to it, with no other events. What should the ledger show under the exercise convention?",
        "Kỳ trả 4 triệu đồng đã đến hạn năm ngày trước, có khoản thu xác minh 1 triệu phân vào kỳ đó, không có sự kiện khác. Theo quy ước bài, sổ ghi thế nào?",
      ),
      t(
        "3 million VND remain overdue at five days past due.",
        "Còn quá hạn 3 triệu đồng với năm ngày quá hạn.",
      ),
      t(
        "3 million VND remain overdue but its age returns to zero.",
        "Còn quá hạn 3 triệu đồng nhưng số ngày về 0.",
      ),
      t(
        "4 million VND remain overdue because partial payments never count.",
        "Còn quá hạn 4 triệu đồng vì khoản trả một phần không bao giờ được tính.",
      ),
    ],
    explanation: t(
      "Subtract the verified payment from the amount due. The unpaid portion remains tied to the same contractual date.",
      "Trừ khoản thu đã xác minh khỏi số đến hạn. Phần chưa trả vẫn gắn với hạn hợp đồng cũ.",
    ),
    minutes: 20,
  }),
  fintechLesson({
    key: "stress-the-portfolio-by-shared-source",
    title: t(
      "Stress the portfolio before a common shock becomes visible",
      "Kiểm sức chịu đựng của danh mục trước cú sốc chung",
    ),
    concept: t(
      "A sensitivity check changes one assumption while holding others fixed. A stress scenario changes several assumptions together to reflect a coherent adverse event. If merchants rely on the same sales platform, a disruption may affect their ability to repay and the value of recoveries at the same time. A stressed expected loss is a scenario output, not the probability of the scenario, a maximum loss, or an accounting provision.",
      "Kiểm độ nhạy thay một giả định và giữ các giả định khác. Kịch bản bất lợi thay nhiều giả định cùng lúc để mô tả một biến cố có liên quan. Nếu nhiều quầy dựa cùng nền tảng bán hàng, gián đoạn có thể ảnh hưởng cả khả năng trả nợ lẫn số tiền thu hồi. Tổn thất kỳ vọng trong kịch bản là kết quả giả định, không phải xác suất kịch bản xảy ra, mức lỗ tối đa hay dự phòng kế toán.",
    ),
    method: t(
      "Split nonoverlapping exposures by their actual shared driver. For each group and horizon multiply exposure by PD and LGD, then add cash amounts, not rates. Keep the units and horizon fixed. Report both the full result and the source of the change. Recheck the proposed share limits and plan for more loss before authorizing new exposure; do not use an arithmetic blend of groups instead of estimating each group.",
      "Chia dư nợ thành các nhóm không trùng theo yếu tố chung thực sự ảnh hưởng. Với từng nhóm và kỳ đo, nhân dư nợ với xác suất vỡ nợ và tỷ lệ tổn thất, rồi cộng số tiền, không cộng tỷ lệ. Giữ cùng đơn vị và kỳ đo. Báo cả kết quả chung lẫn nhóm làm tăng tổn thất. Kiểm lại giới hạn tỷ trọng và chuẩn bị cho tổn thất lớn hơn trước khi duyệt dư nợ mới; không lấy trung bình đơn giản thay cho tính từng nhóm.",
    ),
    worked: t(
      "Group A has 100 million VND exposure dependent on a marketplace. Group B has 200 million independent of it. Baseline assumptions are PD 2%, LGD 40% in both: expected losses are 0.8 and 1.6 million, totaling 2.4 million VND. In an illustrative outage scenario A moves to PD 6% and LGD 50%, while B stays as before. Stress loss is 3.0 + 1.6 = 4.6 million, up 2.2 million VND, all from A.",
      "Nhóm A có dư nợ 100 triệu đồng phụ thuộc một sàn. Nhóm B có 200 triệu không phụ thuộc sàn đó. Cơ sở của cả hai nhóm: PD 2%, LGD 40%, cho tổn thất 0,8 và 1,6 triệu, tổng 2,4 triệu đồng. Khi giả định sàn gián đoạn, A tăng lên PD 6% và LGD 50%, còn B giữ nguyên. Tổn thất bất lợi là 3,0 + 1,6 = 4,6 triệu, tăng 2,2 triệu đồng, đều từ nhóm A.",
    ),
    variation: t(
      "A PD-only sensitivity for A gives 100 × 6% × 40% = 2.4 million VND in that group. Including weaker recoveries raises it to 3 million. A different policy decision may depend on whether the recovery shock is plausible, so keep both rows and explain the assumptions.",
      "Nếu chỉ kiểm PD ở A, tổn thất nhóm là 100 × 6% × 40% = 2,4 triệu đồng. Tính thêm mức thu hồi giảm thì lên 3 triệu. Quyết định có thể khác tùy khả năng thu hồi có thật sự xấu đi không, nên giữ cả hai dòng và giải thích giả định.",
    ),
    practice: [
      t(
        "Use million VND and a common 12-month horizon. A has exposure 60, PD 3%, LGD 30%; B has exposure 140, PD 2%, LGD 40%. In stress, A moves to 8% and 50%, and B to 3% and 40%. Report the two portfolio totals and the change attributable to each group. If the classroom stop rule is stressed expected loss strictly above 4 million, can the team add new exposures under this calculation?",
        "Dùng đơn vị triệu đồng và cùng kỳ 12 tháng. A có dư nợ 60, PD 3%, LGD 30%; B có dư nợ 140, PD 2%, LGD 40%. Kịch bản bất lợi: A lên 8% và 50%, B lên 3% và 40%. Tính hai kết quả danh mục và mức tăng của từng nhóm. Nếu quy tắc bài là dừng khi tổn thất kỳ vọng bất lợi lớn hơn 4 triệu, theo phép tính này có thể thêm dư nợ mới không?",
      ),
      t(
        "Baseline: 0.54 + 1.12 = 1.66 million VND. Stress: 2.40 + 1.68 = 4.08 million VND. A contributes an increase of 1.86 million; B contributes 0.56 million. The stress estimate exceeds the fictional stop threshold, so pause new exposures while investigating. Existing customers still need servicing and monitoring.",
        "Cơ sở: 0,54 + 1,12 = 1,66 triệu đồng. Bất lợi: 2,40 + 1,68 = 4,08 triệu đồng. Nhóm A tăng 1,86 triệu; B tăng 0,56 triệu. Kết quả vượt ngưỡng giả định, nên dừng nhận dư nợ mới để kiểm tra. Vẫn phải phục vụ và theo dõi khách hiện có.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraphs 10.69–10.72: scenario and stress work",
      t(
        "Look for the link between plausible adverse changes and a response; the stop threshold in the lesson is illustrative.",
        "Tìm mối liên hệ giữa thay đổi bất lợi có thể xảy ra và cách ứng phó; ngưỡng dừng trong bài chỉ để minh họa.",
      ),
    ),
    check: [
      t(
        "A portfolio stress raises PD and LGD at the same time for a defined group. What should you do?",
        "Kịch bản bất lợi làm cả PD và LGD tăng trong một nhóm xác định. Tính thế nào?",
      ),
      t(
        "Use both stressed inputs together for that group and report the assumptions.",
        "Dùng đồng thời hai đầu vào bất lợi cho nhóm đó và ghi các giả định.",
      ),
      t(
        "Add the percentage changes and treat their sum as the group's new PD.",
        "Cộng mức tăng phần trăm rồi coi tổng là PD mới của nhóm.",
      ),
      t(
        "Apply the highest PD to every group, regardless of the defined scenario.",
        "Dùng PD cao nhất cho mọi nhóm, bất kể kịch bản đã mô tả.",
      ),
    ],
    explanation: t(
      "The scenario is a coherent set of simultaneous assumptions. A group-level calculation preserves which exposures face which shock.",
      "Kịch bản gồm các giả định xảy ra cùng lúc và nhất quán. Tính theo nhóm giúp giữ đúng dư nợ nào chịu cú sốc nào.",
    ),
    minutes: 24,
    workshop: true,
  }),
  fintechLesson({
    key: "review-a-repayment-change-without-rewriting-the-past",
    title: t(
      "Evaluate a repayment change without erasing history",
      "Xem xét đổi lịch trả nợ mà không xóa lịch sử",
    ),
    concept: t(
      "Remediation is action taken when credit quality weakens or an operational fault puts a borrower at risk of being incorrectly classified. A repayment modification changes contractual obligations if authorized; a reporting correction fixes an inaccurate record of what happened. A customer explaining a cash shortfall has not automatically received a modification. Preserve both the original review and any later authorized change.",
      "Xử lý sớm là hành động khi chất lượng khoản vay xấu đi hoặc lỗi vận hành có thể làm khách bị phân loại sai. Điều chỉnh lịch trả là đổi nghĩa vụ hợp đồng khi được duyệt; sửa báo cáo là sửa bản ghi sai về việc đã xảy ra. Khách giải thích lý do thiếu tiền không tự động được đổi lịch. Giữ cả kết quả rà ban đầu lẫn thay đổi được duyệt về sau.",
    ),
    method: t(
      "First reconcile payments and distinguish a reporting problem from a genuine cash shortfall. If a shortfall remains, compare the existing and proposed schedules with verified collections and expenses. Include costs, dates and any additional terms. Record what remains unresolved, who can approve the change, and a follow-up date. Report the old contractual and new authorized states with their effective dates rather than backdating a convenient result.",
      "Trước hết đối chiếu tiền trả và tách lỗi báo cáo khỏi trường hợp thiếu tiền thật. Nếu vẫn thiếu, so lịch hiện tại và lịch đề xuất với các khoản thu chi đã xác minh. Tính cả chi phí, ngày đến hạn và điều khoản bổ sung. Ghi việc chưa rõ, ai được duyệt và ngày kiểm lại. Báo lịch cũ theo hợp đồng và lịch mới đã duyệt kèm ngày hiệu lực, không sửa lùi ngày để kết quả trông tốt hơn.",
    ),
    worked: t(
      "A clerk sees 6 million VND due and only 2 million posted. An independent reconciliation finds a 4 million transfer received before the cutoff under a different reference. Correct the record and keep the source; no term needs to change. In another case the verified shortfall is 4 million: the borrower asks to move it next month. The request is not approval. Compare the next month's scheduled amount plus 4 million with realistic cash and send the case to an authorized reviewer.",
      "Nhân viên thấy đến hạn 6 triệu đồng nhưng chỉ ghi nhận 2 triệu. Đối chiếu độc lập tìm được khoản chuyển 4 triệu về trước mốc báo cáo nhưng dùng mã khác. Sửa bản ghi, giữ chứng từ; không cần đổi điều khoản. Ở hồ sơ khác, đã xác nhận thiếu 4 triệu và khách xin dời sang tháng sau. Yêu cầu chưa phải quyết định duyệt. So số đến hạn tháng sau cộng 4 triệu với tiền có thể dùng, rồi chuyển người có thẩm quyền.",
    ),
    variation: t(
      "A lower payment next month can make a schedule look easier while increasing total cost or leaving a large final payment. Compare the complete cash schedule and document the decision. In a live setting review all applicable requirements and route the decision to qualified staff; the exercise does not prescribe a particular treatment.",
      "Số trả tháng sau thấp hơn có thể làm lịch có vẻ dễ hơn nhưng lại tăng tổng chi phí hoặc dồn khoản lớn về cuối kỳ. So toàn bộ lịch chi và ghi căn cứ quyết định. Trong thực tế, cần rà yêu cầu áp dụng và chuyển người có chuyên môn; bài tập không quy định một phương án thực tế.",
    ),
    practice: [
      t(
        "File X shows 5 million VND due and 3 million posted. The bank statement confirms a missing 2 million receipt already cleared before the reporting cutoff. File Y also has 5 million due and 3 million received; there is no missing transfer. Y proposes adding the unpaid 2 million to a 4 million installment next month. The best supported next-month cash available after operating costs is 5 million. For each file classify the issue and state the next action. Ignore fees in the exercise.",
        "Hồ sơ X đến hạn 5 triệu đồng nhưng sổ ghi mới thu 3 triệu. Sao kê xác nhận khoản 2 triệu bị thiếu trên sổ đã về trước mốc báo cáo. Hồ sơ Y cũng đến hạn 5 triệu, thực thu 3 triệu và không thiếu giao dịch nào trên sổ. Y đề nghị cộng 2 triệu còn thiếu vào kỳ 4 triệu tháng sau. Dòng tiền có thể dùng sau chi phí vận hành tháng sau, theo chứng từ tốt nhất hiện có, là 5 triệu. Với mỗi hồ sơ, phân loại vấn đề và nêu bước tiếp theo. Bài này bỏ qua phí.",
      ),
      t(
        "X needs a reporting correction with the bank reference and dates, not a term change. Y has a verified shortfall. The proposed next-month amount is 6 million versus 5 million available, so it does not solve the problem under the stated evidence. Do not mark Y as modified yet; route the case for an authorized review and keep the original schedule and analysis.",
        "X cần sửa báo cáo, lưu mã ngân hàng và ngày, không cần đổi điều khoản. Y thực sự còn thiếu. Tháng sau theo đề xuất phải trả 6 triệu trong khi chỉ có 5 triệu để trả, nên phương án chưa giải quyết vấn đề theo chứng từ đã cho. Chưa ghi Y đã đổi lịch; chuyển người có quyền rà và giữ lịch ban đầu cùng phần phân tích.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraphs 10.80–10.83: early remedial action and workout",
      t(
        "Explain why an authorized review and a data correction are different steps in the two cases.",
        "Giải thích vì sao quyết định có thẩm quyền và việc sửa dữ liệu là hai bước khác nhau trong hai hồ sơ.",
      ),
    ),
    check: [
      t(
        "A payment was made before the cutoff but assigned to the wrong loan. What should be done first?",
        "Khách trả trước mốc chốt nhưng giao dịch bị gán nhầm khoản vay. Cần làm gì trước?",
      ),
      t(
        "Verify the payment reference and correct the ledger with an audit trail.",
        "Xác minh mã giao dịch và sửa sổ có lưu dấu vết.",
      ),
      t(
        "Change the original contractual due date.",
        "Đổi hạn trả ban đầu trong hợp đồng.",
      ),
      t(
        "Mark both loans late until a new term is offered.",
        "Ghi cả hai khoản trả chậm đến khi có đề nghị đổi điều khoản.",
      ),
    ],
    explanation: t(
      "This is a record allocation problem, not evidence the borrower needs a new schedule. Correct and document it before judging the account.",
      "Đây là lỗi phân bổ giao dịch, không phải bằng chứng khách cần đổi lịch. Sửa có ghi lại rồi mới đánh giá khoản vay.",
    ),
    minutes: 21,
  }),
];
