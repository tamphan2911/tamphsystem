import { bilingual } from "../economics-sessions";
import { readingSection } from "../reading-structure";
import { one, type Choice } from "../large-scale-data-analytics/review-builder";
import { readingLendingServicing } from "./lending-servicing";
import { crowdCourseId, t } from "./model";
import { passage, reference } from "./transfer";

export const bankingPool = `${crowdCourseId}-lending-and-investment`;
export const bankingLessonId = `${bankingPool}-${readingLendingServicing.key}`;

export const previousBankingPassage = "A Classification of Crowdlending Models";
export const bankingPassage = "A Continually Evolving Classification of Models";

const loanReading = passage(
  4,
  bankingPassage,
  t(
    "Compare who supplies funds in peer-to-peer and balance-sheet lending. The chapter describes lending models; it is not a definition of Banking as a Service.",
    "So sánh bên cấp vốn trong mô hình cho vay ngang hàng và mô hình cho vay bằng vốn trên bảng cân đối. Chương này phân loại các mô hình cho vay, không định nghĩa Banking as a Service.",
  ),
);
const bankReading = reference(
  "https://www.federalreserve.gov/frrs/guidance/joint-statement-on-banks-arrangements-with-third-parties-to-deliver-bank-deposit-products-and-services.htm",
  "U.S. banking agencies, joint statement on third-party deposit arrangements (2024)",
  t(
    "Read the introduction and the Operational and Compliance subsection. Look for the risks of splitting operations and records across firms. This U.S. deposit example illustrates a control problem; it is not a rule for the fictional loan below or for Vietnam.",
    "Đọc phần mở đầu và mục Operational and Compliance. Chú ý rủi ro khi nhiều bên cùng vận hành và giữ các phần hồ sơ khác nhau. Ví dụ về tiền gửi ở Mỹ minh họa một vấn đề kiểm soát, không phải quy định áp dụng cho khoản vay giả định bên dưới hay cho Việt Nam.",
  ),
);

const overview = bilingual((lang) =>
  [
    readingSection(
      t(
        "Banking as a Service and peer-to-peer lending",
        "Banking as a Service và cho vay ngang hàng",
      ),
      t(
        "Banking as a Service (BaaS) is an arrangement in which a bank makes specified banking products or capabilities available through a business partner. Customers may use the partner's app while the bank provides the underlying product. The term describes **how a service is delivered**, not **how a loan is financed**. In peer-to-peer (P2P) lending, the platform brings lenders and borrowers together. A bank can still handle payments for that marketplace without becoming the lender. A bank-funded loan distributed in an app is not automatically P2P.",
        "Banking as a Service (BaaS) là mô hình ngân hàng cung cấp một số sản phẩm hoặc chức năng ngân hàng qua đối tác. Khách hàng có thể dùng ứng dụng của đối tác, còn ngân hàng cung cấp sản phẩm đứng sau ứng dụng. BaaS mô tả **cách cung cấp dịch vụ**, không cho biết **tiền cho vay đến từ đâu**. Trong cho vay ngang hàng (P2P), nền tảng kết nối người cho vay với người vay. Một ngân hàng có thể xử lý dòng tiền cho nền tảng mà không phải là bên cho vay. Khoản vay do ngân hàng cấp vốn qua ứng dụng không tự động trở thành khoản vay P2P.",
      )[lang],
      lang,
    ),
    readingSection(
      t(
        "Who does what, and who bears the loss?",
        "Bên nào làm gì và bên nào chịu lỗ?",
      ),
      t(
        "Separate four roles: the customer interface, the lender named in the contract, the holder of the loan claim, and the servicer that tracks balances and payments. A payment processor may move money on behalf of those parties without taking their credit risk. The original lender can sell some or all of the claim; a guarantee can also change who absorbs a loss. Trace the contract, any transfer and any guarantee before deciding who is exposed. For a repayment, compare the app event, processor settlement and posting to the specific loan. Identify who can correct each record and who must follow up on an exception.",
        "Tách bốn vai trò: bên cung cấp giao diện, bên cho vay đứng tên trong hợp đồng, bên nắm quyền đòi nợ và bên theo dõi dư nợ, thu tiền. Đơn vị xử lý thanh toán có thể chuyển tiền thay các bên mà không chịu rủi ro tín dụng của họ. Bên cho vay ban đầu có thể bán một phần hoặc toàn bộ quyền đòi nợ; bảo lãnh cũng có thể làm thay đổi bên chịu lỗ. Muốn biết ai thực sự chịu rủi ro, hãy đọc hợp đồng, hồ sơ chuyển nhượng và điều khoản bảo lãnh nếu có. Khi đối chiếu một kỳ trả, so yêu cầu trên ứng dụng, chứng từ đã chuyển tiền và bút toán của đúng khoản vay. Xác định ai được sửa từng loại chứng từ và ai xử lý khi các chứng từ chưa khớp.",
      )[lang],
      lang,
    ),
    readingSection(
      t("Benefits and limits", "Lợi ích và giới hạn"),
      t(
        "A partnership can bring a product to customers through a familiar interface without making the app provider build every banking function. It also creates dependencies: a missing status feed can delay reconciliation, and incomplete access to records can delay corrections. Before launch, specify access to reference IDs and timestamps, who answers customer complaints, and who can keep servicing if a partner exits. Do not infer loan ownership, a guarantee, deposit protection or legal responsibility from branding or a partner's name. Check the actual product, contracts and applicable rules.",
        "Hợp tác giúp đưa sản phẩm đến khách qua giao diện quen thuộc mà đối tác không phải tự xây mọi chức năng ngân hàng. Đổi lại, các bên phụ thuộc vào nhau: thiếu dữ liệu trạng thái thì khó đối chiếu, thiếu quyền xem hồ sơ thì khó sửa sai. Trước khi triển khai, làm rõ bên nào được xem mã giao dịch và thời điểm ghi nhận, ai trả lời khiếu nại, và ai tiếp tục phục vụ nếu đối tác rút lui. Không dựa vào tên hay biểu trưng để suy ra ai nắm khoản vay, khoản nào được bảo lãnh, có bảo hiểm tiền gửi hay bên nào chịu trách nhiệm pháp lý. Hãy kiểm tra sản phẩm, hợp đồng và quy định áp dụng.",
      )[lang],
      lang,
    ),
    readingSection(
      t("Assigned reading", "Bài đọc được giao"),
      `${loanReading[lang]}\n\n${bankReading[lang]}`,
      lang,
    ),
  ].join("\n\n"),
);

const check = readingLendingServicing.completionCheck!;
const bodies = [
  readingLendingServicing.content,
  readingLendingServicing.contentVi,
] as const;
export const bankingReading = {
  content: `${overview[0]}\n\n${bodies[0]}`,
  contentVi: `${overview[1]}\n\n${bodies[1]}`,
  completionCheck: {
    ...check,
    explanation:
      "Processor settlement establishes movement of cash, not assignment to a loan. The servicing ledger must record the matched loan ID and payment reference before you can say the installment reduced that loan's balance.",
    explanationVi:
      "Chứng từ thanh toán xác nhận tiền đã chuyển, chưa xác nhận đã trừ vào khoản vay. Chỉ khi sổ theo dõi ghi đúng mã khoản vay và mã giao dịch mới kết luận kỳ trả đã làm giảm dư nợ của khoản đó.",
  },
};

export const bankingCases: Record<
  "SECTION_REVIEW" | "MIDTERM" | "FINAL",
  readonly Choice[]
> = {
  SECTION_REVIEW: [
    one(
      t(
        "The bank alone funds and retains a loan. An app displays it under its own brand. What distinguishes this from P2P lending?",
        "Ngân hàng là bên duy nhất cấp vốn và nắm khoản vay. Ứng dụng hiển thị khoản vay dưới thương hiệu của mình. Điểm nào phân biệt mô hình này với cho vay ngang hàng?",
      ),
      t(
        "The bank supplies the loan; the app is a distribution channel.",
        "Ngân hàng cấp vốn; ứng dụng là kênh phân phối.",
      ),
      t(
        "The app brand supplies the capital.",
        "Bên sở hữu thương hiệu ứng dụng cấp vốn.",
      ),
      t(
        "Anybody using the app is a lender.",
        "Bất kỳ ai dùng ứng dụng cũng là bên cho vay.",
      ),
      t(
        "Use of a bank always proves retail investors fund the loan.",
        "Có ngân hàng tham gia luôn chứng minh nhà đầu tư cá nhân cấp vốn.",
      ),
    ),
    one(
      t(
        "A marketplace matches borrowers with individual lenders. A bank account is used only to transfer their funds. What does the payment arrangement establish?",
        "Nền tảng ghép người vay với người cho vay cá nhân. Một tài khoản ngân hàng chỉ dùng để chuyển tiền của họ. Cách thanh toán này cho biết điều gì?",
      ),
      t(
        "It identifies the payment channel, not the owner of each loan.",
        "Nó cho biết kênh chuyển tiền, không xác định bên nắm từng khoản vay.",
      ),
      t(
        "It proves the bank funded every loan.",
        "Nó chứng minh ngân hàng cấp vốn cho mọi khoản vay.",
      ),
      t(
        "It proves principal is guaranteed.",
        "Nó chứng minh vốn gốc được bảo lãnh.",
      ),
      t(
        "It erases the lenders' original claims.",
        "Nó xóa quyền đòi nợ ban đầu của người cho vay.",
      ),
    ),
  ],
  MIDTERM: [
    one(
      t(
        "A bank originates a loan, then transfers the entire claim without recourse to an investor. The original app still sends repayment reminders. Under the stated terms, who bears a later principal loss?",
        "Ngân hàng cấp khoản vay rồi chuyển nhượng toàn bộ quyền đòi nợ, không có quyền truy đòi, cho nhà đầu tư. Ứng dụng ban đầu vẫn gửi nhắc trả nợ. Theo điều kiện đã nêu, ai chịu khoản mất vốn gốc về sau?",
      ),
      t(
        "The investor now holding the claim.",
        "Nhà đầu tư đang nắm quyền đòi nợ.",
      ),
      t(
        "The app, because it sends messages.",
        "Ứng dụng, vì ứng dụng gửi nhắc.",
      ),
      t(
        "The payment processor, because it moves the cash.",
        "Đơn vị thanh toán, vì bên đó chuyển tiền.",
      ),
      t(
        "The original bank merely because it originated the loan.",
        "Ngân hàng ban đầu chỉ vì đã cấp khoản vay.",
      ),
    ),
    one(
      t(
        "An app incorrectly shows a cleared installment. The processor has a matching settlement reference but the bank has not posted it. Which status is supported?",
        "Ứng dụng báo nhầm rằng kỳ trả đã tất toán. Đơn vị thanh toán có mã chuyển tiền khớp nhưng ngân hàng chưa hạch toán. Có thể xác nhận trạng thái nào?",
      ),
      t(
        "The payment settled at the processor; application to the loan remains unverified.",
        "Đơn vị thanh toán đã xác nhận chuyển tiền; chưa xác minh đã ghi giảm dư nợ.",
      ),
      t("The loan balance must already be lower.", "Dư nợ chắc chắn đã giảm."),
      t(
        "The borrower is proven not to have paid.",
        "Đã chứng minh người vay chưa trả.",
      ),
      t(
        "The bank should enter the payment twice to ensure it appears.",
        "Ngân hàng nên ghi hai lần để không bỏ sót khoản trả.",
      ),
    ),
  ],
  FINAL: [
    one(
      t(
        "A platform wants to switch its customer interface but keep the bank product and existing servicing roles. Which specific condition should it test before switching?",
        "Nền tảng muốn đổi giao diện khách hàng nhưng giữ nguyên sản phẩm của ngân hàng và các bên đang theo dõi khoản vay. Trước khi chuyển, cần kiểm tra điều kiện cụ thể nào?",
      ),
      t(
        "Staff can match existing payment references to the correct loan and route unresolved cases to the responsible party.",
        "Nhân viên đối chiếu được mã giao dịch cũ với đúng khoản vay và chuyển trường hợp chưa khớp đến bên chịu trách nhiệm.",
      ),
      t(
        "The old logo appears in at least one menu.",
        "Biểu trưng cũ xuất hiện ở ít nhất một mục.",
      ),
      t(
        "The new app can show the same total without individual references.",
        "Ứng dụng mới hiện cùng số tổng mà không cần mã từng khoản.",
      ),
      t(
        "The bank transfers all credit risk when the interface changes.",
        "Ngân hàng chuyển toàn bộ rủi ro tín dụng khi đổi giao diện.",
      ),
    ),
    one(
      t(
        "A partner advertises that every account and investment in its app has the same protection because the bank's logo appears. Which review is appropriate?",
        "Đối tác quảng cáo mọi tài khoản và khoản đầu tư trong ứng dụng đều được bảo vệ như nhau vì có biểu trưng ngân hàng. Nên kiểm tra như thế nào?",
      ),
      t(
        "Identify each product, its legal provider, its terms and the rules applicable to that product.",
        "Xác định từng sản phẩm, bên cung cấp theo pháp lý, điều khoản và quy định áp dụng cho sản phẩm đó.",
      ),
      t(
        "Approve once the logo has been verified.",
        "Duyệt ngay khi xác minh biểu trưng.",
      ),
      t(
        "Assume payment processing guarantees all investments.",
        "Mặc định việc xử lý thanh toán bảo đảm mọi khoản đầu tư.",
      ),
      t(
        "Apply the rules for the first product to every other product.",
        "Dùng quy định của sản phẩm đầu tiên cho mọi sản phẩm còn lại.",
      ),
    ),
  ],
};
