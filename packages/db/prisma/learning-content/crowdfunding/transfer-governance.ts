import { t } from "./model";
import { passage, reference, transfer } from "./transfer";

export const governanceTransfer = [
  transfer({
    key: "reconcile-a-hypothetical-withholding-with-net-cash",
    title: t(
      "Separate an amount withheld from the final tax bill",
      "Phân biệt số tiền khấu trừ với nghĩa vụ thuế cuối cùng",
    ),
    minutes: 26,
    concept: t(
      "Gross proceeds track the transaction before deductions. Net cash tracks what reaches an account. A platform fee is payment for a service; withholding, where applicable, is money held or remitted under a tax rule. Neither net cash nor a withholding line alone tells you the taxpayer's final liability. Filing, attribution and timing depend on applicable rules.",
      "Số tiền gộp là giá trị trước các khoản trừ; tiền thực nhận là số vào tài khoản. Phí nền tảng là khoản trả cho dịch vụ. Khoản khấu trừ tại nguồn, nếu có áp dụng, là tiền được giữ lại hoặc nộp theo quy định thuế. Chỉ nhìn số thực nhận hoặc dòng khấu trừ không cho biết số thuế cuối cùng. Việc kê khai, xác định người có nghĩa vụ và thời điểm ghi nhận phụ thuộc quy định áp dụng.",
    ),
    method: t(
      "For this fictional ledger only, apply the supplied rates to their stated bases and reconcile the payout. Keep the gross amount, fee, tax withheld and payout in separate columns. A real determination would require the product type, taxpayer, jurisdiction, transaction date and official effective text.",
      "Chỉ trong sổ giả định của bài, áp tỷ lệ đã cho vào đúng căn cứ tính rồi đối chiếu tiền chuyển. Ghi riêng khoản gộp, phí, số giữ lại và thực nhận. Nếu xử lý giao dịch thật, cần xác định loại sản phẩm, người có nghĩa vụ, nơi áp dụng, ngày giao dịch và văn bản chính thức có hiệu lực.",
    ),
    assignedReading: passage(
      9,
      "platforms and legal institutions",
      t(
        "Distinguish rules enforced by institutions from steps implemented by the platform. Do not infer a tax rate from a historical example.",
        "Phân biệt quy định do cơ quan có thẩm quyền áp dụng với quy trình nền tảng tự triển khai. Không suy ra mức thuế từ ví dụ lịch sử.",
      ),
    ),
    worked: t(
      "In the exercise, gross amount is 80 million VND. The service fee is 4, and the fictional rule withholds 5% of gross. Payout is 80 − 4 − 4 = 72. If a separate fictional reconciliation states liability of 6 with full credit for the 4 already remitted, the amount still due is 2, not 6 again.",
      "Trong bài, tiền gộp là 80 triệu đồng. Phí dịch vụ 4 triệu; quy ước giả định giữ lại 5% trên tiền gộp. Số chuyển là 80 − 4 − 4 = 72 triệu. Nếu kết toán giả định xác định nghĩa vụ 6 triệu và cho trừ đủ 4 triệu đã nộp, còn phải nộp 2 triệu, không nộp lại cả 6.",
    ),
    variationTitle: t(
      "A different base changes withholding",
      "Đổi căn cứ tính làm thay đổi số khấu trừ",
    ),
    variation: t(
      "If the fictional rule used the post-fee amount, withholding would be 5% of 76 = 3.8 million and payout 72.2. Do not change the base without changing the stated rule.",
      "Nếu quy ước giả định lấy số sau phí làm căn cứ, khoản giữ lại là 5% × 76 = 3,8 triệu và thực nhận 72,2 triệu. Không tự đổi căn cứ tính nếu quy tắc vẫn giữ nguyên.",
    ),
    practice: [
      t(
        "Under a fictional 4% gross rule, calculate the payout on 50 million VND with a 3 million fee. What must be checked to turn the withholding into a final liability?",
        "Theo quy tắc giả định giữ 4% trên tiền gộp, tính thực nhận khi thu gộp 50 triệu đồng và phí 3 triệu. Muốn biết nghĩa vụ cuối cùng còn cần kiểm tra gì?",
      ),
      t(
        "Withheld is 2 and payout 45 million. Final liability needs separate applicable rules and evidence that any amounts remitted can be credited. The exercise rate does not give it.",
        "Giữ lại 2 triệu, thực nhận 45 triệu. Muốn biết nghĩa vụ cuối cùng phải xem quy định áp dụng và chứng từ về khoản đã nộp được trừ. Tỷ lệ giả định trong bài không đủ để kết luận.",
      ),
    ],
    check: [
      t(
        "Fictional ledger: gross 100 million VND, platform fee 8 million, 3% withheld on gross. Which statement is correct?",
        "Sổ giả định: tiền gộp 100 triệu, phí nền tảng 8 triệu, giữ lại 3% trên tiền gộp. Nhận định nào đúng?",
      ),
      t(
        "Payout is 89 million; 3 million withheld does not by itself determine final liability.",
        "Thực nhận 89 triệu; giữ lại 3 triệu chưa cho biết nghĩa vụ thuế cuối cùng.",
      ),
      t(
        "Payout is 92 million because withholding is not a cash deduction.",
        "Thực nhận 92 triệu vì khoản giữ lại không làm giảm tiền mặt.",
      ),
      t(
        "The fee and withholding together are always the final tax bill.",
        "Phí cộng khoản giữ lại luôn bằng nghĩa vụ thuế cuối cùng.",
      ),
    ],
  }),
  transfer({
    key: "test-that-a-disclosure-changes-an-informed-choice",
    title: t(
      "Test whether users can act on a disclosure",
      "Kiểm tra người dùng có hiểu và dùng được thông tin công bố",
    ),
    minutes: 24,
    concept: t(
      "A disclosure is information supplied before a decision. Its effectiveness is different from its presence. A short summary can reduce reading time but may omit fees, loss conditions, payout timing or recourse. Measure comprehension on realistic decisions, and keep readability and contract accuracy separate.",
      "Công bố thông tin là cung cấp thông tin trước khi người dùng quyết định. Có hiện nội dung chưa chắc người đọc hiểu để sử dụng. Bản tóm tắt ngắn giúp đọc nhanh nhưng có thể bỏ sót phí, khi nào chịu lỗ, lúc nào nhận tiền hoặc khiếu nại ở đâu. Hãy kiểm tra khả năng trả lời tình huống thực tế và đánh giá riêng độ dễ đọc với độ đúng so với hợp đồng.",
    ),
    method: t(
      "Randomly show two accurate presentations to comparable users. Ask the same concrete question of everyone assigned. Report comprehension per assigned user and completion counts separately. Do not optimize completion or acceptance alone if misunderstanding is the risk.",
      "Phân ngẫu nhiên hai cách trình bày đều đúng cho các nhóm người dùng tương đương. Hỏi cùng một câu cụ thể cho mọi người đã được phân nhóm. Báo cáo số hiểu đúng trên toàn bộ nhóm được phân và ghi riêng số người hoàn thành. Nếu rủi ro là hiểu nhầm, đừng chỉ tối ưu tỷ lệ hoàn thành hoặc chấp nhận.",
    ),
    assignedReading: reference(
      "https://documents1.worldbank.org/curated/en/492761513113437043/pdf/Good-practices-for-financial-consumer-protection-2017-edition.pdf#page=39",
      "World Bank, Good Practices for Financial Consumer Protection (2017), B1",
      t(
        "Find the guidance on plain language, timing and complaint contacts. This is a design reference, not a rule for a particular jurisdiction.",
        "Tìm phần về cách viết dễ hiểu, thời điểm công bố và đầu mối khiếu nại. Đây là tài liệu tham khảo về thiết kế, không phải quy định của một nước cụ thể.",
      ),
    ),
    worked: t(
      "Two layouts are each shown to 100 people. In A, 72 complete and 45 correctly explain who pays a refund fee; in B, 60 complete and 51 answer correctly. B has lower completion but better observed comprehension per assigned user: 51% versus 45%. It is not correct to report the non-completers as proven misunderstandings; they supplied no evidence.",
      "Mỗi cách trình bày được gửi cho 100 người. A có 72 người hoàn thành, 45 người giải thích đúng ai chịu phí hoàn tiền. B có 60 người hoàn thành, 51 người trả lời đúng. B có tỷ lệ hoàn thành thấp hơn nhưng tỷ lệ trả lời đúng trên số người được phân nhóm cao hơn: 51% so với 45%. Người không hoàn thành chưa cung cấp bằng chứng; không thể coi họ đều đã hiểu sai.",
    ),
    variationTitle: t(
      "Check a second material term",
      "Kiểm tra thêm một điều khoản quan trọng",
    ),
    variation: t(
      "If B improves fee comprehension but more respondents incorrectly believe principal is guaranteed, do not declare a general improvement. Report both results and correct the guarantee presentation before testing again.",
      "Nếu B giúp hiểu phí tốt hơn nhưng nhiều người lại tưởng vốn gốc được bảo đảm, không nên kết luận B tốt hơn về mọi mặt. Ghi cả hai kết quả, sửa phần trình bày về bảo đảm vốn rồi mới thử lại.",
    ),
    practice: [
      t(
        "A has 40 correct out of 50 completers; B has 48 correct out of 80 completers. Each was assigned to 100 people. Compare the two denominator choices.",
        "A có 40 câu đúng trong 50 người hoàn thành; B có 48 trong 80 người hoàn thành. Mỗi nhóm ban đầu có 100 người. So kết luận theo hai mẫu số.",
      ),
      t(
        "A is higher among completers (80% vs 60%); B is higher on correct answers per assigned user (48% vs 40%). Report both because completion differs.",
        "Trong nhóm hoàn thành, A cao hơn (80% so với 60%); trên toàn bộ nhóm được phân, B cao hơn (48% so với 40%). Cần báo cáo cả hai vì tỷ lệ hoàn thành khác nhau.",
      ),
    ],
    check: [
      t(
        "A notice is displayed to 120 users. Ninety complete a test; 54 answer the recourse question correctly. What share of assigned users demonstrably understood that term?",
        "Thông báo được hiện cho 120 người. Có 90 người làm xong bài kiểm tra và 54 người trả lời đúng câu về quyền khiếu nại. Tỷ lệ trên toàn bộ người được phân nhóm đã chứng tỏ hiểu điều khoản là bao nhiêu?",
      ),
      t("54/120 = 45%.", "54/120 = 45%."),
      t("54/90 = 60%.", "54/90 = 60%."),
      t("90/120 = 75%.", "90/120 = 75%."),
    ],
  }),
  transfer({
    key: "plan-servicing-continuity-after-a-platform-exit",
    title: t(
      "Keep servicing separate from platform continuity",
      "Tách việc tiếp tục thu nợ khỏi việc nền tảng còn hoạt động",
    ),
    minutes: 26,
    concept: t(
      "A platform can stop operating while its customers' underlying contracts remain in force under the stated scenario. Continuity means knowing which records and responsibilities transfer: balances, collection instructions, pending disputes, custody and access. A backup provider reduces interruption only if it can receive reconciled records and actually act.",
      "Trong tình huống giả định, nền tảng có thể dừng hoạt động nhưng các hợp đồng với khách hàng vẫn còn hiệu lực. Phương án tiếp tục phục vụ phải chỉ ra dữ liệu và trách nhiệm nào được bàn giao: số dư, hướng dẫn thu tiền, tranh chấp còn mở, bên giữ tiền và quyền truy cập. Có đơn vị dự phòng chỉ giúp giảm gián đoạn nếu bên đó nhận được dữ liệu đã đối chiếu và có quyền xử lý.",
    ),
    method: t(
      "List open claims, last reconciled cash, unresolved entries and the control owner. Test totals and individual account allocations before switching instructions. Track how many accounts and how much balance remain unresolved after the handoff; one percentage cannot replace both.",
      "Lập danh sách khoản phải thu còn mở, tiền đã đối chiếu lần cuối, mục chưa rõ và người chịu trách nhiệm kiểm tra. So tổng và số phân bổ từng tài khoản trước khi chuyển hướng dẫn thu. Sau bàn giao, ghi cả số tài khoản còn vướng và số dư tương ứng; một tỷ lệ không thay được cả hai.",
    ),
    worked: t(
      "A transfer covers 120 borrower records and 960 million VND outstanding. The backup can validate 116 records totaling 820 million. Account coverage is 116/120 ≈ 96.7%, but balance coverage is 820/960 ≈ 85.4%. Four records account for the unresolved 140 million. Do not mark all servicing transferred based on the first percentage.",
      "Bàn giao 120 hồ sơ vay, tổng dư nợ 960 triệu đồng. Đơn vị dự phòng xác minh được 116 hồ sơ với 820 triệu. Theo số hồ sơ là 116/120 ≈ 96,7%, nhưng theo dư nợ chỉ 820/960 ≈ 85,4%. Bốn hồ sơ còn lại chiếm 140 triệu. Không thể chỉ dựa vào tỷ lệ hồ sơ để báo đã bàn giao xong.",
    ),
    variationTitle: t(
      "An error on one account can hide in matched totals",
      "Tổng khớp vẫn có thể che lỗi theo từng tài khoản",
    ),
    variation: t(
      "If two borrowers' balances were swapped, portfolio cash totals could still match. Compare each stable account ID with dated payment history and preserve the old file until corrections are confirmed.",
      "Nếu số dư của hai người vay bị đổi chỗ, tổng danh mục vẫn có thể khớp. Đối chiếu từng mã tài khoản với lịch sử trả tiền theo ngày và giữ bản cũ đến khi xác nhận đã sửa.",
    ),
    practice: [
      t(
        "There are 50 accounts carrying 600 million VND. The backup validates 48 accounts and 420 million. Find both coverage rates and state what should be investigated.",
        "Có 50 tài khoản, dư nợ 600 triệu đồng. Bên dự phòng xác minh 48 tài khoản và 420 triệu. Tính hai tỷ lệ đã xác minh và nêu phần cần kiểm tra.",
      ),
      t(
        "Coverage is 96% by account and 70% by balance. The two unresolved accounts carry 180 million; check their event histories and who can authorize servicing.",
        "Theo số tài khoản là 96%; theo số dư là 70%. Hai tài khoản còn vướng mang dư nợ 180 triệu; cần kiểm tra lịch sử giao dịch và ai được quyền xử lý.",
      ),
    ],
    check: [
      t(
        "The portfolio's total cash matches after a handoff, but the new servicer cannot attach two receipts to accounts. What should happen?",
        "Tổng tiền danh mục khớp sau bàn giao, nhưng bên thu nợ mới chưa gắn được hai khoản thu vào tài khoản. Nên xử lý thế nào?",
      ),
      t(
        "Record unresolved allocations and verify each account before declaring the handoff complete.",
        "Ghi hai khoản chưa phân bổ và đối chiếu từng tài khoản trước khi xác nhận bàn giao xong.",
      ),
      t(
        "Mark them paid using the matching overall total.",
        "Dựa vào tổng khớp để ghi hai hồ sơ đã trả.",
      ),
      t(
        "Delete the old event history now that the portfolio total matches.",
        "Xóa lịch sử cũ vì tổng danh mục đã khớp.",
      ),
    ],
  }),
];
