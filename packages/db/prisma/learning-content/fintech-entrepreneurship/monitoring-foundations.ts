import { originationLesson as lesson } from "./origination-foundation";
import { t } from "./model";

const records = [
  "§§10.46–10.51",
  t(
    "Identify what the lender must retain to reconstruct its decisions and servicing history.",
    "Xác định hồ sơ cần lưu để dựng lại quyết định và quá trình quản lý khoản vay.",
  ),
] as const;
const state = [
  "§§10.52–10.55",
  t(
    "Distinguish credit classification from the information needed to monitor an obligation.",
    "Phân biệt phân loại rủi ro với thông tin dùng để theo dõi nghĩa vụ trả nợ.",
  ),
] as const;
export const monitoringFoundations = [
  lesson(
    "define-the-monitoring-snapshot-before-counting",
    t(
      "Reporting cutoffs and the monitoring population",
      "Ngày chốt báo cáo và phạm vi khoản vay theo dõi",
    ),
    [
      t(
        "A monitoring snapshot measures loan states at one cutoff. The reporting population is the set of facilities that the report claims to cover. Define the unit and inclusion rules first: accounts, borrowers and commitments are different units.",
        "Báo cáo tại một thời điểm đo trạng thái khoản vay tại ngày chốt. Phạm vi báo cáo là tập khoản vay hoặc hạn mức mà báo cáo cần bao quát. Hãy xác định đơn vị và quy tắc đưa vào trước: tài khoản, người vay và cam kết là ba đơn vị khác nhau.",
      ),
      t(
        "Freeze the roster, contractual schedule and received evidence available at the cutoff. Compare like dates and use stable identifiers. For a comparable historical report, retain both the original as-reported snapshot and any dated restatement with its reason.",
        "Chốt danh sách, lịch hợp đồng và chứng từ đã nhận đến mốc báo cáo. So số liệu cùng cách chốt kỳ và dùng mã ổn định. Khi cần sửa số liệu kỳ trước, giữ cả bản đã báo cáo và bản điều chỉnh có ngày, kèm lý do.",
      ),
      t(
        "A payment confirmed later may have been effective before cutoff, but the verification was not known to the original report. Avoid silently treating those two facts as identical.",
        "Một khoản được xác minh muộn có thể đã thanh toán trước ngày chốt, nhưng lúc lập báo cáo chưa biết kết quả xác minh. Không âm thầm coi hai việc đó là một.",
      ),
    ],
    [
      t(
        "A day-30 report is built from 20 active accounts. A transfer sent on day 29 is confirmed on day 32. Keep the original unresolved entry. If the corrected report uses actual settlement before day 30, record that settlement date and the separate verification date.",
        "Báo cáo ngày 30 gồm 20 tài khoản đang hoạt động. Giao dịch gửi ngày 29 nhưng đến ngày 32 mới xác minh. Giữ trạng thái chưa rõ ở bản gốc. Nếu bản điều chỉnh ghi tiền đã về trước ngày 30, ghi ngày tiền về và ngày xác minh riêng.",
      ),
      t(
        "A new account opened on day 31 belongs to the next active snapshot, not the day-30 population.",
        "Tài khoản mở ngày 31 thuộc báo cáo tiếp theo, không nằm trong phạm vi ngày 30.",
      ),
    ],
    [
      t(
        "A payment dated day 23 was first verified on day 28. The review was run on day 25. Which two dates and statuses should appear in the original and corrected reports?",
        "Khoản trả có ngày 23 nhưng ngày 28 mới xác minh. Báo cáo được lập ngày 25. Ghi hai ngày và trạng thái nào trong bản gốc và bản điều chỉnh?",
      ),
      t(
        "The original remains unverified at day 25. The correction can record effective day 23, once supported, and discovery on day 28. Retain the reason for the change.",
        "Bản gốc vẫn chưa xác minh tại ngày 25. Bản điều chỉnh có thể ghi hiệu lực ngày 23 khi đã đủ căn cứ và ghi ngày xác minh 28, kèm lý do thay đổi.",
      ),
    ],
    [
      t(
        "Which population belongs in a day-20 snapshot of active accounts?",
        "Báo cáo ngày 20 về tài khoản đang hoạt động cần dùng danh sách nào?",
      ),
      t(
        "The active roster as of day 20.",
        "Danh sách còn hoạt động tại ngày 20.",
      ),
      t("Accounts first opened on day 21.", "Tài khoản mới mở ngày 21."),
      t(
        "Only the accounts with complete payment records.",
        "Chỉ tài khoản có đủ chứng từ trả nợ.",
      ),
    ],
    t(
      "Evidence coverage must be reported separately from the frozen population.",
      "Độ đầy đủ chứng từ được báo riêng, không làm thay đổi danh sách đã chốt.",
    ),
    records,
  ),
  lesson(
    "separate-contract-schedule-servicing-ledger-and-source",
    t(
      "Contract schedules, servicing ledgers, and reconciliation",
      "Lịch hợp đồng, sổ theo dõi khoản vay và đối chiếu",
    ),
    [
      t(
        "The contract schedule is what is due and when. The servicing ledger is what was posted and how it was allocated. The external payment source is evidence that cash moved, not evidence that it was posted to the correct loan.",
        "Lịch hợp đồng cho biết khoản nào đến hạn và ngày nào. Sổ theo dõi ghi giao dịch đã hạch toán và hạch toán vào khoản nào. Nguồn thanh toán bên ngoài chứng minh có dòng tiền, chưa chứng minh đã phân đúng khoản vay.",
      ),
      t(
        "Match transfers to the account and due item using independent identifiers. Confirm transfer amount, currency, effective date and posting date. Reconcile totals and exceptions separately; two totals agreeing can still hide payments posted to the wrong borrower.",
        "Ghép giao dịch với tài khoản và kỳ đến hạn bằng mã đối chiếu độc lập. Xác nhận số tiền, đồng tiền, ngày hiệu lực và ngày hạch toán. Đối chiếu cả tổng lẫn các dòng ngoại lệ; tổng trùng nhau vẫn có thể che việc ghi nhầm khách.",
      ),
      t(
        "A reversal is not a second cash receipt. Keep the original posting and the linked reversal so the visible balance and the audit trail can both be explained.",
        "Bút toán đảo không phải lần thu thứ hai. Giữ giao dịch gốc và bút toán đảo có liên kết để giải thích được số dư lẫn lịch sử.",
      ),
    ],
    [
      t(
        "Two accounts each owe 2 million VND. A verified 2 million transfer references account B, but the system credits A. Total collections still equal 2 million. The loan-level reconciliation must correct the allocation, not count a second transfer.",
        "Hai tài khoản mỗi bên đến hạn 2 triệu đồng. Giao dịch 2 triệu đã xác minh ghi mã B, nhưng hệ thống ghi có A. Tổng tiền thu vẫn 2 triệu. Cần sửa phân bổ theo từng khoản vay, không cộng thêm một giao dịch.",
      ),
      t(
        "If the transfer reference is unreadable, hold it unmatched and seek supporting evidence instead of matching by amount alone.",
        "Nếu không đọc được mã, giữ ở danh sách chưa khớp và tìm chứng từ bổ sung thay vì ghép chỉ theo số tiền.",
      ),
    ],
    [
      t(
        "A ledger records a 3 million payment. The bank feed shows a 3 million credit and a linked 3 million reversal. There are no other receipts. What should the reconciliation conclude?",
        "Sổ ghi đã thu 3 triệu. Sao kê có một khoản ghi có 3 triệu và một giao dịch đảo liên kết đúng 3 triệu. Không có khoản thu khác. Đối chiếu cần kết luận gì?",
      ),
      t(
        "Net confirmed cash is zero for this pair. Retain the original credit and reversal, correct the loan posting if necessary, and recheck the due state.",
        "Tiền ròng xác nhận cho cặp này là 0. Giữ cả giao dịch gốc lẫn giao dịch đảo, sửa hạch toán khoản vay nếu cần rồi kiểm lại tình trạng đến hạn.",
      ),
    ],
    [
      t(
        "Can equal portfolio totals prove every loan's payment was allocated correctly?",
        "Tổng tiền cả danh mục khớp có chứng minh từng khoản vay được phân bổ đúng không?",
      ),
      t("No; use loan-level matches.", "Không; phải đối chiếu từng khoản vay."),
      t("Yes, without any account identifiers.", "Có, không cần mã tài khoản."),
      t(
        "Yes, whenever all payments have the same size.",
        "Có nếu mọi khoản thanh toán bằng nhau.",
      ),
    ],
    t(
      "Misallocations can cancel out in totals while still harming individual borrowers.",
      "Sai lệch có thể triệt tiêu trong tổng nhưng vẫn làm từng người vay bị ghi nhận sai.",
    ),
    records,
  ),
  lesson(
    "distinguish-lateness-default-and-cure",
    t(
      "Lateness, default classification, and cure",
      "Trả chậm, phân loại vỡ nợ và trở lại trạng thái bình thường",
    ),
    [
      t(
        "Lateness refers to an overdue contractual amount. Default is a separate classification under a stated framework, potentially based on more than days overdue. A cure is a return to a better state under explicit criteria, not any movement in the outstanding balance.",
        "Trả chậm là có khoản đến hạn theo hợp đồng mà chưa trả. Vỡ nợ là phân loại riêng theo tiêu chí đã nêu, có thể xét thêm yếu tố ngoài số ngày quá hạn. Trở lại trạng thái bình thường phải đạt điều kiện cụ thể, không chỉ vì dư nợ thay đổi.",
      ),
      t(
        "Apply contractual payment allocation before assigning age. Apply the classification criteria separately. A partial receipt can reduce arrears without clearing the oldest unpaid item; fully clearing arrears may still be short of a sustained cure rule.",
        "Phân bổ khoản đã thu theo hợp đồng rồi mới tính số ngày. Sau đó áp tiêu chí phân loại riêng. Trả một phần có thể giảm tiền quá hạn nhưng chưa tất toán kỳ cũ nhất; trả hết phần quá hạn vẫn có thể chưa đủ điều kiện duy trì để được trở lại trạng thái bình thường.",
      ),
      t(
        "Terms, thresholds and cure periods in this course are illustrative. An unresolved feed should use a verification state, not a definitive adverse label.",
        "Điều khoản, ngưỡng và thời gian theo dõi trong bài chỉ để minh họa. Nếu dữ liệu nguồn chưa rõ, ghi chờ xác minh, không vội gán trạng thái bất lợi.",
      ),
    ],
    [
      t(
        "A confirmed amount is 12 days late under the classroom rule. This is arrears, not automatically default. The borrower clears it before the next report; the ledger can show no current arrears while a policy still requires another observed period before calling the account cured.",
        "Theo quy ước bài, một khoản xác nhận đã chậm 12 ngày. Đây là nợ quá hạn, không mặc nhiên là vỡ nợ. Khách trả hết trước báo cáo sau; sổ có thể hết quá hạn nhưng chính sách vẫn yêu cầu quan sát thêm một kỳ trước khi coi tình trạng đã phục hồi.",
      ),
      t(
        "If a payment remains unverified rather than confirmed absent, investigate the posting and keep the evidence status visible.",
        "Nếu khoản trả chưa xác minh chứ chưa khẳng định không có, rà giao dịch và giữ trạng thái chứng từ hiển thị.",
      ),
    ],
    [
      t(
        "An account owes 5 million VND from the oldest installment. It pays 2 million that is verified and allocated. This fictional cure requires zero arrears plus two consecutive assessed periods. What did the payment establish?",
        "Kỳ cũ nhất còn thiếu 5 triệu đồng. Khách trả 2 triệu đã xác minh và phân bổ. Quy tắc giả định yêu cầu hết quá hạn và theo dõi hai kỳ liên tiếp để ghi nhận phục hồi. Khoản trả chứng minh được gì?",
      ),
      t(
        "It reduces this installment's arrears to 3 million. The age still starts from the same due date, and the cure has not been established.",
        "Số quá hạn kỳ này giảm còn 3 triệu. Ngày tính tuổi nợ không đổi, và chưa đủ căn cứ ghi đã phục hồi.",
      ),
    ],
    [
      t(
        "Does a verified partial receipt always restore a good repayment classification?",
        "Trả một phần đã xác minh có luôn đưa khoản vay về phân loại tốt không?",
      ),
      t(
        "No; compare the remaining state with the stated cure rules.",
        "Không; so trạng thái còn lại với điều kiện phục hồi đã ghi.",
      ),
      t(
        "Yes, because any cash receipt resets age.",
        "Có, vì nhận khoản nào cũng tính tuổi lại.",
      ),
      t("Yes, when the report is monthly.", "Có nếu báo cáo theo tháng."),
    ],
    t(
      "A cash event and a classification outcome have distinct decision rules.",
      "Sự kiện thu tiền và kết quả phân loại dùng hai nhóm điều kiện riêng.",
    ),
    state,
  ),
  lesson(
    "verify-a-warning-before-applying-customer-treatment",
    t(
      "Early-warning signals, evidence, and escalation",
      "Tín hiệu cảnh báo sớm, chứng từ và chuyển xử lý",
    ),
    [
      t(
        "An early-warning indicator is a signal that justifies review, not an adverse outcome by itself. A verified breach is evidence that a defined rule has been crossed. Escalation routes a case to an accountable role with a deadline and a specific decision to make.",
        "Chỉ báo sớm là tín hiệu cần kiểm tra, chưa phải kết quả bất lợi. Vi phạm đã xác minh là bằng chứng vượt quy tắc đã định nghĩa. Chuyển xử lý là giao hồ sơ cho người chịu trách nhiệm với thời hạn và quyết định cần đưa ra.",
      ),
      t(
        "Give each signal a data source, window, comparison rule, evidence status and next action. Check whether a feed outage, change in business hours, or seasonality explains the signal before classifying the customer. Name the owner and record when to review again.",
        "Mỗi tín hiệu cần nguồn dữ liệu, kỳ đo, quy tắc so sánh, tình trạng chứng từ và bước tiếp theo. Trước khi phân loại khách, kiểm tra có gián đoạn dữ liệu, đổi giờ bán hay yếu tố thời vụ không. Ghi người phụ trách và mốc rà lại.",
      ),
      t(
        "A warning system can generate false alerts. Evaluate workload and outcomes after verification, not just the number of alerts. Avoid actions whose authorization or evidence threshold has not been met.",
        "Cảnh báo có thể báo nhầm. Đánh giá khối lượng xử lý và kết quả sau xác minh, không chỉ đếm số báo động. Không áp dụng biện pháp khi chưa có đủ chứng từ hay thẩm quyền.",
      ),
    ],
    [
      t(
        "Payouts appear to fall by 40% for one day but the provider reports an incomplete file. Mark the signal and assign reconciliation by the next report; do not classify every merchant as worse because a feed failed.",
        "Tiền quyết toán có vẻ giảm 40% trong một ngày nhưng nhà cung cấp báo tệp chưa đủ. Ghi nhận tín hiệu và giao đối chiếu trước kỳ báo cáo tiếp theo; không xếp mọi quầy vào hạng xấu hơn vì lỗi nguồn.",
      ),
      t(
        "If the source is complete and the merchant confirms a shutdown, update the reason and separately assess how scheduled payments and expected cash change.",
        "Nếu nguồn đầy đủ và quầy xác nhận ngừng bán, cập nhật lý do và đánh giá riêng lịch trả nợ cùng dòng tiền dự kiến.",
      ),
    ],
    [
      t(
        "A rule triggers after two full verified weeks below a legacy sales level. One full week fell below; the second was only half reported. State whether the breach is verified and name what to request.",
        "Quy tắc báo động khi hai tuần đầy đủ, đã kiểm đều thấp hơn mức tham chiếu. Tuần đầu thấp, tuần hai mới báo một nửa. Vi phạm đã xác minh chưa và cần xin gì?",
      ),
      t(
        "Not verified. Obtain the full second-week data with its reporting scope and reassess against the same threshold. Keep the case in review until then.",
        "Chưa xác minh. Xin dữ liệu đầy đủ của tuần hai kèm phạm vi báo cáo, rồi so lại cùng ngưỡng. Trong thời gian đó giữ hồ sơ ở trạng thái đang rà.",
      ),
    ],
    [
      t(
        "What should a system do when an alert is driven by incomplete reporting?",
        "Hệ thống nên làm gì khi cảnh báo do báo cáo chưa đầy đủ?",
      ),
      t(
        "Route for data verification with a deadline.",
        "Chuyển xác minh dữ liệu, có thời hạn.",
      ),
      t("Mark the borrower as having defaulted.", "Đánh dấu khách đã vỡ nợ."),
      t(
        "Turn every missing row into zero without recording it.",
        "Điền 0 vào mọi dòng thiếu mà không ghi chú.",
      ),
    ],
    t(
      "Incomplete evidence supports follow-up, not a definitive adverse borrower state.",
      "Thiếu dữ liệu là lý do để kiểm thêm, chưa đủ kết luận bất lợi về người vay.",
    ),
    state,
  ),
];
