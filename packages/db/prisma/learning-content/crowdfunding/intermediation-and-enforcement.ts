import { bilingual } from "../economics-sessions";
import { one } from "../large-scale-data-analytics/review-builder";
import { independentPractice, readingSection } from "../reading-structure";
import { readingGovernanceEvidence } from "./governance-evidence";
import { crowdCourseId, t } from "./model";
import { passage } from "./transfer";
import { platformTransfer } from "./transfer-platform";

const industryReading = passage(
  11,
  "Fig. 11.4 and the concluding discussion",
  t(
    "Trace how new services change the relationship between established banks and fintech firms. Pick one function where they might compete and one where they might cooperate. Use Chapter 4 in the original lesson below to check who takes the credit risk.",
    "Theo dõi cách dịch vụ mới làm thay đổi quan hệ giữa ngân hàng đã hoạt động lâu năm và công ty fintech. Chọn một khâu họ có thể cạnh tranh và một khâu có thể hợp tác. Đọc thêm chương 4 được giao ở phần dưới để xác định ai chịu rủi ro tín dụng.",
  ),
);

const industry = bilingual((lang) =>
  [
    readingSection(
      t(
        "When a platform changes an industry",
        "Khi nền tảng làm thay đổi một ngành",
      ),
      t(
        "An intermediary performs a function between parties: it might find customers, verify applicants, finance transactions, keep payment records, or absorb losses. A platform can remove one intermediary from a particular step without removing the need for that step. For example, direct online applications can replace a local broker's referrals. The platform now controls search and collection of applications, while a bank or investors may still provide the money. Reintermediation means a new intermediary takes over some of these functions, not that the old institution necessarily disappears.",
        "Bên trung gian đảm nhiệm một công việc giữa các bên, chẳng hạn tìm khách, xác minh hồ sơ, cấp vốn, theo dõi thanh toán hoặc chịu lỗ. Nền tảng có thể bỏ qua một bên trung gian ở một khâu mà công việc đó vẫn phải làm. Chẳng hạn, xưởng có thể nộp hồ sơ qua mạng thay vì nhờ môi giới tại địa phương giới thiệu. Khi đó nền tảng phụ trách tìm kiếm và tiếp nhận hồ sơ, còn tiền vẫn có thể do ngân hàng hoặc nhà đầu tư cung cấp. Đây là sự thay đổi bên làm trung gian, không nhất thiết là sự biến mất của tổ chức cũ.",
      )[lang],
      lang,
    ),
    readingSection(
      t(
        "Follow the work, the funds, and the loss",
        "Lần theo công việc, nguồn vốn và khoản lỗ",
      ),
      t(
        "Compare three arrangements for the same fictional workshop seeking a loan. In each case ask who attracts and screens the borrower, who pays out principal, who services the loan, and who absorbs an unpaid balance. These are assumptions for the example, not descriptions of all banks or platforms.\n\n| Channel | Application and servicing | Capital and credit loss |\n| --- | --- | --- |\n| Local bank branch | Bank staff take the application; the bank keeps the loan ledger | Bank lends and holds the claim |\n| Platform referral | Platform gathers the application and earns a referral fee; bank screens and services | Same bank lends and holds the claim |\n| Marketplace loan | Platform screens and arranges the loan, then services it for investors | Investors fund and hold the claim; they bear the loss absent a guarantee |\n\nThe referral changes how a customer finds and applies for a loan but not who bears credit risk. The marketplace also changes the source of finance. The platform can reduce search time while creating new dependencies on its rankings and records. To test whether finance actually became more accessible, compare the full applicant journey and total costs for similar borrowers, not just visits or the speed of the form.",
        "So ba cách một xưởng giả định có thể vay tiền. Ở mỗi cách, hỏi ai tìm khách và thẩm định, ai giải ngân tiền gốc, ai theo dõi thu nợ và ai chịu phần không thu được. Bảng chỉ nêu giả định của bài, không mô tả mọi ngân hàng hay nền tảng.\n\n| Kênh | Tiếp nhận hồ sơ và quản lý khoản vay | Nguồn vốn và bên chịu lỗ |\n| --- | --- | --- |\n| Chi nhánh ngân hàng | Nhân viên nhận hồ sơ, ngân hàng giữ sổ theo dõi nợ | Ngân hàng cấp vốn và nắm quyền đòi nợ |\n| Nền tảng giới thiệu khách | Nền tảng nhận hồ sơ và hưởng phí giới thiệu; ngân hàng thẩm định và quản lý khoản vay | Vẫn là ngân hàng cấp vốn và nắm quyền đòi nợ |\n| Vay qua sàn kết nối | Nền tảng thẩm định, thu xếp khoản vay và theo dõi thu nợ thay nhà đầu tư | Nhà đầu tư cấp vốn, nắm quyền đòi nợ và chịu lỗ nếu không có bảo lãnh |\n\nKênh giới thiệu đổi cách tìm và nộp hồ sơ, nhưng không đổi bên chịu rủi ro tín dụng. Sàn kết nối còn làm đổi cả nguồn vốn. Nền tảng có thể giúp tìm nhanh hơn, song người dùng lại phụ thuộc vào cách xếp hạng và hồ sơ nền tảng giữ. Muốn biết vốn có thực sự dễ tiếp cận hơn, hãy so toàn bộ quá trình từ lúc nộp tới lúc nhận tiền và tổng chi phí giữa những người vay tương đương, không chỉ so lượt truy cập hay tốc độ điền đơn.",
      )[lang],
      lang,
    ),
    readingSection(
      t("Textbook reading", "Đọc giáo trình"),
      industryReading[lang],
      lang,
    ),
    independentPractice(
      [
        t(
          "A cooperative keeps funding its loans and bearing losses. A portal replaces local introductions, displays offers in rank order, and stores applications. The cooperative still handles repayments. Name one replaced function, one retained function, and one new dependency. What would show borrowers really gained access?",
          "Một hợp tác xã vẫn cấp vốn và chịu lỗ trên các khoản vay. Cổng trực tuyến thay việc giới thiệu tại địa phương, xếp hạng đề nghị vay và lưu hồ sơ. Hợp tác xã vẫn thu nợ. Nêu một khâu đã đổi, một khâu giữ nguyên và một điểm phụ thuộc mới. Dùng bằng chứng gì để biết người vay thực sự dễ tiếp cận vốn hơn?",
        ),
        t(
          "The portal replaces local introductions. The cooperative retains funding, collection, and loan losses. Applicants now depend on ranking and the portal's application records. One useful comparison is the share of comparable eligible borrowers who actually receive funds within the same period, alongside their total costs.",
          "Cổng thay khâu giới thiệu tại địa phương. Hợp tác xã vẫn cấp vốn, thu nợ và chịu lỗ. Người vay giờ phụ thuộc vào thứ hạng và hồ sơ trên cổng. Có thể so tỷ lệ người đủ điều kiện thực nhận tiền trong cùng thời hạn, giữa những nhóm tương đương, kèm tổng chi phí của họ.",
        ),
      ],
      lang,
    ),
  ].join("\n\n"),
);

const enforcementReading = passage(
  8,
  "Mapping Ethical Considerations in Crowdfunding; Conclusion",
  t(
    "Identify which actor the chapter addresses when it proposes platform sanctions. Contrast that role with public enforcement. The review steps below are a fictional platform policy for practice, not legal advice.",
    "Xác định chương sách đang nói đến chủ thể nào khi đề xuất biện pháp xử lý của nền tảng. Phân biệt vai trò đó với việc thực thi pháp luật của cơ quan nhà nước. Các bước xét dưới đây là quy trình giả định để luyện tập, không phải hướng dẫn pháp lý.",
  ),
);

const enforcement = bilingual((lang) =>
  [
    readingSection(
      t("A hold is not a penalty", "Tạm giữ không phải là một hình thức phạt"),
      t(
        "A protective hold pauses a particular payment while evidence needed for a safe transfer is missing. It ends when the stated release condition is met or the request is otherwise resolved. A corrective requirement asks the organizer to repair a verified problem, for example by correcting a misleading update and notifying affected backers. A contractual sanction restricts participation after review has established a breach, for example by temporarily blocking new campaigns. The platform must distinguish what it may do under its own terms from what only a public authority can do.",
        "Tạm giữ để bảo vệ tiền là dừng một khoản chuyển cụ thể khi chưa đủ bằng chứng để chuyển an toàn. Việc giữ kết thúc khi đủ điều kiện giải ngân đã nêu hoặc yêu cầu được xử lý theo cách khác. Yêu cầu khắc phục là đề nghị bên tổ chức sửa vấn đề đã xác minh, chẳng hạn sửa thông báo gây hiểu nhầm và báo lại cho người góp bị ảnh hưởng. Biện pháp xử lý theo điều khoản hạn chế quyền tham gia sau khi xem xét và xác định có vi phạm, ví dụ tạm thời không cho mở chiến dịch mới. Cần phân biệt quyền xử lý theo điều khoản của nền tảng với thẩm quyền chỉ cơ quan nhà nước mới có.",
      )[lang],
      lang,
    ),
    readingSection(
      t(
        "Decide the smallest action that addresses the problem",
        "Chọn biện pháp vừa đủ để xử lý vấn đề",
      ),
      t(
        "In Foundry's fictional policy, an unverified payee triggers a hold on the affected transfer only. An independently verified duplicate progress report triggers a correction and notice. A repeated material misstatement after correction can lead to a time-limited block on new listings, after a separate reviewer checks the evidence and applicable platform terms. The decision records the reason, scope, end or review date, and a route to contest it. Keep the original decision and any later appeal outcome. A restriction on new listings does not cancel existing duties: refunds, verified payouts and records still need an assigned owner. Leaving the hold open indefinitely or freezing every account without evidence can harm people who did not cause the problem.",
        "Theo quy trình giả định của Foundry, chưa xác minh người nhận thì chỉ giữ khoản chuyển có liên quan. Nếu người kiểm tra độc lập xác nhận một báo cáo tiến độ bị ghi trùng, phải sửa báo cáo và thông báo lại. Nếu bên tổ chức vẫn lặp lại việc báo sai thông tin quan trọng sau khi đã được yêu cầu sửa, nền tảng có thể tạm ngừng cho đăng chiến dịch mới sau khi người xét độc lập kiểm tra bằng chứng và điều khoản áp dụng. Quyết định ghi rõ lý do, phạm vi, ngày kết thúc hoặc ngày xem lại và cách đề nghị xét lại. Giữ quyết định ban đầu cùng kết quả xét lại nếu có. Không cho đăng mới không xóa nghĩa vụ cũ: vẫn cần người phụ trách hoàn tiền, chuyển các khoản đã xác minh và lưu hồ sơ. Giữ vô thời hạn hoặc khóa mọi tài khoản khi chưa có căn cứ có thể gây thiệt hại cho người không gây ra vấn đề.",
      )[lang],
      lang,
    ),
    readingSection(
      t("Textbook reading", "Đọc giáo trình"),
      enforcementReading[lang],
      lang,
    ),
    independentPractice(
      [
        t(
          "Foundry sees an unverified bank change on one transfer and a confirmed repeated false progress report after an earlier correction. Two unrelated refunds already passed every check. Under the fictional policy, propose separate actions and explain what happens to the refunds.",
          "Foundry phát hiện một khoản chuyển vừa đổi tài khoản nhận mà chưa xác minh. Một báo cáo tiến độ sai cũng được xác nhận là đã lặp lại sau lần yêu cầu sửa trước. Hai khoản hoàn tiền không liên quan đã đạt mọi bước kiểm tra. Theo quy trình giả định, đề xuất cách xử lý riêng và cho biết hai khoản hoàn được giải quyết thế nào.",
        ),
        t(
          "Hold only the changed transfer pending independent verification. Document the repeated breach and send a proposed, time-limited block on new listings to independent review; give notice and a route to appeal. The two unrelated refunds continue through the assigned servicing process. Neither a hold nor a block is a public finding of fraud.",
          "Chỉ giữ khoản vừa đổi tài khoản để chờ xác minh độc lập. Ghi bằng chứng vi phạm lặp lại, chuyển đề xuất tạm ngừng đăng mới có thời hạn cho người xét độc lập, rồi thông báo và nêu cách đề nghị xét lại. Hai khoản hoàn không liên quan vẫn được xử lý theo quy trình đã giao. Tạm giữ hay hạn chế đăng mới đều không phải kết luận của cơ quan nhà nước về gian lận.",
        ),
      ],
      lang,
    ),
  ].join("\n\n"),
);

const supplement = (
  original: typeof readingGovernanceEvidence,
  theory: ReturnType<typeof t>,
) => ({
  original,
  replacement: {
    content: `${theory[0]}\n\n${original.content}`,
    contentVi: `${theory[1]}\n\n${original.contentVi}`,
  },
});

export const industryAndEnforcement = [
  {
    ...supplement(platformTransfer[0]!.lesson, industry),
    moduleId: `${crowdCourseId}-platforms-and-matching`,
    key: "change-market-intermediary",
    cases: {
      SECTION_REVIEW: one(
        t(
          "An app replaces branch introductions. The same bank screens, funds and retains the loans. Which function changed hands?",
          "Ứng dụng thay việc giới thiệu qua chi nhánh. Vẫn là ngân hàng đó thẩm định, cấp vốn và nắm khoản vay. Khâu nào đã đổi bên thực hiện?",
        ),
        t(
          "Finding and bringing applicants to the lender.",
          "Tìm và đưa người nộp hồ sơ đến bên cho vay.",
        ),
        t("Holding the loan assets.", "Nắm giữ tài sản là các khoản vay."),
        t(
          "Funding borrowers with the app's capital.",
          "Cấp tiền vay bằng vốn của ứng dụng.",
        ),
        t(
          "Absorbing borrowers' credit losses.",
          "Chịu tổn thất khi người vay không trả.",
        ),
      ),
      MIDTERM: one(
        t(
          "Portal A refers applicants to banks. Portal B services loans funded and held by investors who have no guarantee. Where does credit risk sit?",
          "Cổng A giới thiệu người vay cho ngân hàng. Cổng B thu nợ thay nhà đầu tư, còn nhà đầu tư cấp vốn và nắm khoản vay mà không được bảo lãnh. Ai chịu rủi ro tín dụng?",
        ),
        t(
          "With the bank holding A's loans and the investors holding B's loans.",
          "Ngân hàng nắm khoản vay qua A và nhà đầu tư nắm khoản vay qua B chịu rủi ro.",
        ),
        t(
          "With both portals because each has an online interface.",
          "Cả hai cổng chịu vì đều có giao diện trực tuyến.",
        ),
        t(
          "With B alone because it processes the repayment records.",
          "Chỉ B chịu vì xử lý hồ sơ trả nợ.",
        ),
        t(
          "With neither bank nor investors because both use a digital channel.",
          "Cả ngân hàng lẫn nhà đầu tư đều không chịu vì đều dùng kênh số.",
        ),
      ),
      FINAL: one(
        t(
          "A new marketplace doubled completed applications. What would best test whether similar eligible borrowers obtained usable credit more often than through the branch?",
          "Sàn mới làm số hồ sơ nộp xong tăng gấp đôi. Đo gì để kiểm tra người đủ điều kiện có đặc điểm tương đương thực sự nhận được tiền vay thường xuyên hơn so với qua chi nhánh?",
        ),
        t(
          "Compare the share actually funded within the same period and compare total borrowing costs.",
          "So tỷ lệ thực nhận tiền trong cùng thời hạn và so tổng chi phí vay.",
        ),
        t(
          "Compare visits to the app with the branch's count of issued loans.",
          "So lượt vào ứng dụng với số khoản chi nhánh đã giải ngân.",
        ),
        t(
          "Count only funded users and compare how many completed the form.",
          "Chỉ xét người đã nhận tiền rồi so số người điền xong biểu mẫu.",
        ),
        t(
          "Assume quicker completion shows fewer credit losses.",
          "Coi việc điền đơn nhanh hơn là bằng chứng tổn thất tín dụng giảm.",
        ),
      ),
    },
  },
  {
    ...supplement(readingGovernanceEvidence, enforcement),
    moduleId: `${crowdCourseId}-governance-and-controls`,
    key: "hold-correction-or-sanction",
    cases: {
      SECTION_REVIEW: one(
        t(
          "A campaign's new payout account has not been verified. No breach has been established. Which action is a protective hold under the lesson policy?",
          "Tài khoản nhận tiền mới chưa được xác minh. Chưa có kết luận vi phạm. Theo quy trình trong bài, tạm giữ để bảo vệ tiền là làm gì?",
        ),
        t(
          "Pause this transfer until an independent destination check is resolved.",
          "Dừng khoản chuyển này cho đến khi xác minh độc lập tài khoản nhận.",
        ),
        t(
          "Permanently bar the organizer from future fundraising.",
          "Cấm vĩnh viễn bên tổ chức huy động vốn về sau.",
        ),
        t(
          "Declare a breach and stop all unrelated refunds.",
          "Kết luận vi phạm và dừng tất cả khoản hoàn không liên quan.",
        ),
        t(
          "Carry over the previous approval and send the money.",
          "Dùng quyết định duyệt trước và chuyển tiền ngay.",
        ),
      ),
      FINAL: one(
        t(
          "An independent review confirms repeated misleading reports after correction. The platform policy permits a temporary block on new campaigns. Two old refunds already pass all checks. What should the decision include?",
          "Người xét độc lập xác nhận bên tổ chức lặp lại báo cáo gây hiểu nhầm sau khi đã sửa. Điều khoản cho phép tạm ngừng mở chiến dịch mới. Hai khoản hoàn cũ đã qua mọi bước kiểm tra. Quyết định cần nêu gì?",
        ),
        t(
          "A reasoned, time-limited block and a review route, while assigning responsibility for the two refunds.",
          "Lý do, thời hạn và cách đề nghị xét lại việc tạm ngừng, đồng thời giao người tiếp tục xử lý hai khoản hoàn.",
        ),
        t(
          "An indefinite freeze of every transaction until the organizer accepts the finding.",
          "Đóng băng vô thời hạn mọi giao dịch cho đến khi bên tổ chức chấp nhận kết luận.",
        ),
        t(
          "Cancellation of the old refunds because there can be no servicing after a block.",
          "Hủy hai khoản hoàn cũ vì đã hạn chế thì không được tiếp tục phục vụ.",
        ),
        t(
          "Deletion of the original finding if a review is requested.",
          "Xóa kết luận ban đầu nếu có đề nghị xét lại.",
        ),
      ),
    },
  },
] as const;
