import { originationLesson as lesson } from "./origination-foundation";
import { t } from "./model";

const scope = [
  "§§10.61–10.66",
  t(
    "Trace how the portfolio information system shows the composition and concentration of exposures.",
    "Xem hệ thống thông tin danh mục thể hiện cơ cấu và mức độ tập trung của các khoản tín dụng ra sao.",
  ),
] as const;
const classification = [
  "§§10.52–10.55",
  t(
    "Separate the observation of a payment outcome from the quality and reach of the underlying records.",
    "Phân biệt kết quả trả nợ đã quan sát với chất lượng và độ bao phủ của hồ sơ dùng để đo.",
  ),
] as const;

export const monitoringPortfolio = [
  lesson(
    "name-the-unit-before-counting-customers-and-facilities",
    t(
      "Borrowers, facilities, and portfolio units",
      "Người vay, khoản tín dụng và đơn vị thống kê danh mục",
    ),
    [
      t(
        "A borrower is the party that owes payment. A facility is one contractual arrangement, which may have several drawdowns. The same borrower can have more than one facility. A count of facilities measures the servicing workload differently from the number of customers affected.",
        "Người vay là bên có nghĩa vụ thanh toán. Một khoản tín dụng là một thỏa thuận hợp đồng, có thể giải ngân nhiều lần. Một người vay có thể có nhiều khoản. Đếm khoản tín dụng phản ánh khối lượng theo dõi, không đồng nghĩa với số khách bị ảnh hưởng.",
      ),
      t(
        "Choose a stable identifier for the unit asked about. For a borrower-level arrears measure, decide whether any overdue facility makes that borrower count once. For a monetary measure, sum outstanding balances without duplicating the same draw in both the loan and the draw table.",
        "Dùng mã ổn định cho đúng đơn vị được hỏi. Với chỉ tiêu quá hạn theo người vay, quy định một người có ít nhất một khoản quá hạn sẽ được tính một lần. Với chỉ tiêu tiền, cộng dư nợ mà không lặp cùng một khoản giải ngân trong cả bảng khoản vay lẫn bảng lần rút vốn.",
      ),
      t(
        "Two reports may both be right while giving different rates if they use different units. Their numerator, denominator and rules must be reported alongside the result.",
        "Hai báo cáo có thể đều đúng mà cho tỷ lệ khác nhau nếu dùng đơn vị khác nhau. Cần trình bày tử số, mẫu số và quy tắc cùng với kết quả.",
      ),
    ],
    [
      t(
        "A has two overdue facilities, B has one current facility and C has one current facility. The overdue facility rate is 2/4, while the share of borrowers with any overdue facility is 1/3.",
        "A có hai khoản quá hạn; B và C mỗi người có một khoản còn đúng hạn. Tỷ lệ theo khoản là 2/4, còn tỷ lệ người có ít nhất một khoản quá hạn là 1/3.",
      ),
      t(
        "Adding a current facility for B changes the facility denominator to five but does not create a fourth borrower.",
        "Thêm một khoản đang đúng hạn cho B làm mẫu số theo khoản thành năm, nhưng không tạo ra người vay thứ tư.",
      ),
    ],
    [
      t(
        "A has one overdue and one current facility, B has two overdue facilities, and C has one current facility. Report both rates.",
        "A có một khoản quá hạn và một khoản đúng hạn, B có hai khoản quá hạn, C có một khoản đúng hạn. Tính hai tỷ lệ theo khoản và theo người.",
      ),
      t(
        "Three of five facilities are overdue. Two of three borrowers have an overdue facility; B counts once at borrower level.",
        "Có ba trong năm khoản quá hạn. Có hai trong ba người có khoản quá hạn; B chỉ tính một lần khi đếm theo người.",
      ),
    ],
    [
      t(
        "Which identifier counts people once if each person can have two loans?",
        "Cần mã nào để mỗi người chỉ được tính một lần nếu một người có thể có hai khoản vay?",
      ),
      t("A stable borrower identifier.", "Mã người vay ổn định."),
      t("The last installment amount.", "Số tiền trả kỳ trước."),
      t(
        "The facility number as a person key.",
        "Mã khoản vay dùng làm mã người.",
      ),
    ],
    t(
      "A borrower key links distinct facilities to their common customer; a facility key does not.",
      "Mã người vay nối nhiều khoản với cùng một khách; mã khoản vay không làm được việc đó.",
    ),
    scope,
  ),
  lesson(
    "explain-why-observed-lateness-is-not-a-cohort-rate",
    t(
      "Unknown payment outcomes, coverage, and bounds",
      "Kết quả trả nợ chưa rõ, độ bao phủ và khoảng tỷ lệ",
    ),
    [
      t(
        "Coverage is the share of the original cohort whose outcomes are known. The observed late rate divides verified late cases by cases with known outcomes. The cohort's true rate is not identified when outcomes are missing and the missing cases may differ.",
        "Độ bao phủ là tỷ lệ thành viên nhóm gốc có kết quả đã xác minh. Tỷ lệ chậm quan sát lấy số chậm đã xác minh chia cho số đã rõ kết quả. Khi còn thiếu kết quả và các trường hợp thiếu có thể khác số đã rõ, chưa biết chính xác tỷ lệ của toàn nhóm.",
      ),
      t(
        "At a fixed age, divide verified late cases by the original roster for the lower bound. Add every unknown outcome to verified late cases for the upper bound, keeping the same roster. Then compare both with the policy threshold. A threshold inside the interval cannot be settled by the data alone.",
        "Tại cùng số ngày kể từ giải ngân, lấy số chậm đã xác minh chia cho danh sách gốc để có cận dưới. Tính cận trên bằng cách cộng toàn bộ trường hợp chưa rõ vào số chậm, vẫn dùng danh sách gốc. So hai cận với ngưỡng. Nếu ngưỡng nằm trong khoảng, dữ liệu chưa đủ để kết luận.",
      ),
      t(
        "Bounds describe missing-outcome uncertainty, not sampling confidence intervals. When no status is known, the observed rate is undefined even though the bounds are zero to one.",
        "Khoảng cận phản ánh bất định do thiếu kết quả, không phải khoảng tin cậy do lấy mẫu. Khi chưa rõ trạng thái nào, tỷ lệ quan sát không xác định dù hai cận là 0 và 1.",
      ),
    ],
    [
      t(
        "A roster has 20 accounts: 12 known on time, 3 known late, 5 unresolved. Coverage is 15/20 = 75%, observed lateness is 3/15 = 20%, and the cohort rate is between 3/20 and 8/20, or 15% to 40%.",
        "Nhóm gốc có 20 tài khoản: 12 đúng hạn, 3 trễ đã xác minh, 5 chưa rõ. Độ bao phủ là 15/20 = 75%, tỷ lệ chậm quan sát là 3/15 = 20%, còn tỷ lệ cả nhóm nằm giữa 3/20 và 8/20, tức 15% đến 40%.",
      ),
      t(
        "Resolving an unknown account as on time improves coverage and narrows the upper bound without changing the lower bound.",
        "Xác minh một trường hợp chưa rõ là đúng hạn sẽ tăng độ bao phủ, hạ cận trên và giữ nguyên cận dưới.",
      ),
    ],
    [
      t(
        "Of 25 original accounts, 15 are known on time, 5 late and 5 unknown. Find coverage, observed lateness, and bounds. Can the full cohort be known to be at or below 30% late?",
        "Trong 25 tài khoản gốc, 15 đúng hạn, 5 chậm và 5 chưa rõ. Tính độ bao phủ, tỷ lệ chậm quan sát và hai cận. Có chắc tỷ lệ cả nhóm không quá 30% không?",
      ),
      t(
        "Coverage is 20/25 = 80%, observed lateness 5/20 = 25%, and bounds 5/25 to 10/25 = 20% to 40%. No: 30% is between the bounds.",
        "Độ bao phủ 20/25 = 80%, tỷ lệ chậm quan sát 5/20 = 25%, hai cận 5/25 đến 10/25 = 20% đến 40%. Không chắc: 30% nằm giữa hai cận.",
      ),
    ],
    [
      t(
        "Which denominator belongs in the full-cohort upper bound?",
        "Mẫu số của cận trên cho toàn nhóm là gì?",
      ),
      t("The original cohort size.", "Quy mô nhóm gốc."),
      t("Only known late cases.", "Chỉ các trường hợp chậm đã rõ."),
      t(
        "Only accounts with verified outcomes.",
        "Chỉ tài khoản đã xác minh kết quả.",
      ),
    ],
    t(
      "The question concerns everyone assigned to the cohort, including those still unresolved.",
      "Chỉ tiêu hỏi về toàn bộ nhóm, kể cả trường hợp chưa xác định được kết quả.",
    ),
    classification,
  ),
  lesson(
    "separate-cohort-age-from-calendar-pressure",
    t(
      "Cohort age and calendar time",
      "Tuổi nhóm giải ngân và thời điểm theo lịch",
    ),
    [
      t(
        "A vintage groups loans by when they originated. Age is time since origination; calendar time is when a measurement is taken. An older cohort has had more opportunity to reach scheduled installments, so a same-calendar-day comparison can mix unlike payment opportunities.",
        "Nhóm giải ngân gồm các khoản bắt đầu trong cùng kỳ. Tuổi khoản vay là thời gian kể từ lúc giải ngân; thời điểm theo lịch là ngày đo. Nhóm cũ có nhiều cơ hội đến kỳ trả hơn, nên so cùng ngày có thể đem những nhóm chưa có cơ hội trả như nhau ra so.",
      ),
      t(
        "For an age comparison, reconstruct each group's state at an equivalent point since origination and use the same definition, cutoff conventions and coverage. For a calendar shock, keep the calendar date but stratify by age or due opportunities to interpret changes.",
        "Để so cùng tuổi, dựng trạng thái của mỗi nhóm tại cùng số ngày kể từ giải ngân, dùng cùng định nghĩa, cách chốt và cách tính độ bao phủ. Nếu xét cú sốc theo ngày lịch, giữ cùng ngày nhưng tách theo tuổi hoặc số kỳ đã đến hạn để hiểu biến động.",
      ),
      t(
        "Equal age does not make cohorts equally risky. Product terms, recruitment route and market conditions may still differ. Do not attribute differences to a policy automatically.",
        "Cùng tuổi không có nghĩa mức rủi ro như nhau. Điều khoản, kênh tuyển khách và điều kiện thị trường vẫn có thể khác. Không tự quy chênh lệch cho một chính sách.",
      ),
    ],
    [
      t(
        "May loans show 4 of 20 late on day 30; June loans show 1 of 20 late on day 14. Comparing 20% with 5% does not show that June performed better. Wait for or reconstruct June day 30.",
        "Khoản giải ngân tháng 5 có 4/20 chậm ở ngày 30; tháng 6 có 1/20 chậm ở ngày 14. So 20% với 5% chưa cho thấy tháng 6 tốt hơn. Cần chờ hoặc dựng số liệu tháng 6 tại ngày 30.",
      ),
      t(
        "If both have day-30 data but the later group used a longer repayment schedule, also check how many obligations were actually due by day 30.",
        "Nếu cả hai có dữ liệu ngày 30 nhưng nhóm sau có lịch trả dài hơn, kiểm thêm bao nhiêu nghĩa vụ thực sự đến hạn trước ngày 30.",
      ),
    ],
    [
      t(
        "A trial began with weekly repayments, then shifted to monthly repayments. Its day-14 late rate fell. Give two pieces of evidence needed before calling the new policy safer.",
        "Đợt thử ban đầu trả hằng tuần rồi chuyển sang hằng tháng. Tỷ lệ chậm ngày 14 giảm. Nêu hai thông tin cần có trước khi gọi chính sách mới an toàn hơn.",
      ),
      t(
        "Compare borrowers at equivalent repayment opportunities, and verify outcome coverage for each schedule. Also report applicable mix or terms changes rather than attributing the improvement from the raw day-14 rate alone.",
        "So các nhóm khi đã có cơ hội đến kỳ trả tương đương, rồi kiểm độ đầy đủ kết quả theo từng lịch. Nêu thêm khác biệt về cơ cấu hoặc điều khoản; không quy kết chỉ từ tỷ lệ thô ngày 14.",
      ),
    ],
    [
      t(
        "Which comparison best preserves opportunity to observe payments?",
        "So sánh nào giữ cơ hội quan sát trả nợ tương đương hơn?",
      ),
      t(
        "Same age and comparable scheduled due opportunities.",
        "Cùng tuổi và số cơ hội đến hạn tương đương.",
      ),
      t(
        "Same calendar date, regardless of origination.",
        "Cùng ngày lịch, bất kể ngày giải ngân.",
      ),
      t(
        "The newest cohort versus the oldest without adjustment.",
        "Nhóm mới nhất với nhóm cũ nhất, không điều chỉnh.",
      ),
    ],
    t(
      "A common date alone does not align how many payments were due.",
      "Chỉ dùng cùng ngày không làm số kỳ phải trả trở nên tương đương.",
    ),
    classification,
  ),
  lesson(
    "trace-new-book-growth-to-exposure-not-just-principal",
    t(
      "Exposure concentration before and after a decision",
      "Mức độ tập trung dư nợ trước và sau quyết định",
    ),
    [
      t(
        "Concentration measures dependence on one borrower, connected group, region, sector, or source of repayment. Exposure shares use a monetary denominator, not customer counts. A view by buyer dependency can reveal common risk even if every borrower is individually small.",
        "Mức tập trung đo sự phụ thuộc vào một người vay, nhóm liên quan, địa bàn, ngành hoặc nguồn trả. Tỷ trọng dư nợ dùng mẫu số là số tiền, không phải số khách. Xét theo bên mua chung có thể phát hiện rủi ro chung dù từng người vay đều nhỏ.",
      ),
      t(
        "Write numerator and denominator from the same inventory. After an approval or repayment, update affected components and recompute the ratio. For a dependency group, include the new proposal in the group numerator only if it is linked under the stated definition.",
        "Lấy tử số và mẫu số từ cùng một danh sách dư nợ. Sau khi duyệt hoặc nhận trả, cập nhật các phần bị ảnh hưởng rồi tính lại. Với nhóm phụ thuộc chung, chỉ đưa đề nghị mới vào tử số nhóm nếu hồ sơ có liên hệ theo định nghĩa đã nêu.",
      ),
      t(
        "Exposures can be linked to more than one factor. Do not sum overlapping factor shares as if they were distinct pieces of the total. A lower share may coexist with higher absolute exposure.",
        "Một khoản có thể phụ thuộc nhiều yếu tố. Không cộng các tỷ trọng chồng nhau như các phần rời của tổng. Tỷ trọng giảm vẫn có thể đi cùng số tiền chịu rủi ro tăng.",
      ),
    ],
    [
      t(
        "Linked exposure is 36 million VND of 100 million. A new unrelated 20 million increases the denominator, so the share falls from 36% to 30%, but linked cash exposure remains 36 million.",
        "Dư nợ liên quan là 36 triệu trên 100 triệu đồng. Duyệt thêm 20 triệu không liên quan làm mẫu số tăng, tỷ trọng giảm từ 36% xuống 30%, nhưng số tiền liên quan vẫn 36 triệu.",
      ),
      t(
        "If instead 20 million of unrelated loans are repaid, the share rises to 36/80 = 45%, even though no linked loan grows.",
        "Ngược lại, nếu thu hồi 20 triệu nợ không liên quan, tỷ trọng tăng lên 36/80 = 45% dù không khoản liên quan nào tăng.",
      ),
    ],
    [
      t(
        "A portfolio has 45 million VND linked out of 120 million. Compare two new 15 million commitments, one linked and one unrelated. Give the resulting linked shares.",
        "Danh mục có 45 triệu đồng liên quan trên 120 triệu. So hai đề nghị mới 15 triệu: một có liên quan và một không. Tính tỷ trọng sau từng đề nghị.",
      ),
      t(
        "Linked case: 60/135 ≈ 44.44%. Unrelated case: 45/135 ≈ 33.33%. Both have the same total; the numerator differs.",
        "Khoản liên quan: 60/135 ≈ 44,44%. Khoản không liên quan: 45/135 ≈ 33,33%. Tổng dư nợ giống nhau; tử số khác nhau.",
      ),
    ],
    [
      t(
        "What can increase a group exposure share while group loans remain unchanged?",
        "Điều gì có thể làm tỷ trọng nhóm tăng dù nợ trong nhóm không đổi?",
      ),
      t(
        "Repayment outside the group that reduces the total denominator.",
        "Thu nợ ngoài nhóm làm tổng ở mẫu số giảm.",
      ),
      t("Adding exposure outside the group.", "Duyệt thêm dư nợ ngoài nhóm."),
      t(
        "Recording a second copy of the same total.",
        "Ghi thêm một bản sao của cùng tổng dư nợ.",
      ),
    ],
    t(
      "The same numerator divided by a smaller positive total gives a larger share.",
      "Giữ nguyên tử số mà giảm tổng dương ở mẫu số thì tỷ trọng tăng.",
    ),
    scope,
  ),
];
