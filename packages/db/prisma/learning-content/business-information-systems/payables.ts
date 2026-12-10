import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "three-way-match",
    after: introKey,
    title: p(
      "Three-way matching: order, receipt, and invoice",
      "Đối chiếu ba bên: đơn mua, phiếu nhận và hóa đơn",
    ),
    passage: bookChapter(4, "Process: Invoice Verification"),
    focus: p(
      "Separate the document that authorizes the purchase, the evidence of acceptance and the supplier's claim.",
      "Phân biệt chứng từ cho phép mua, bằng chứng đã chấp nhận hàng hoặc dịch vụ và khoản nhà cung cấp yêu cầu trả.",
    ),
    companion: {
      passage: bisOpen.procurement,
      focus: p(
        "Trace invoice verification after goods receipt and before payment.",
        "Theo dõi bước kiểm tra hóa đơn sau nhận hàng và trước thanh toán.",
      ),
    },
    theory: [
      [
        p(
          "Each record answers a different question",
          "Mỗi chứng từ trả lời một câu hỏi khác nhau",
        ),
        p(
          "The approved purchase order sets agreed quantities and terms. The posted goods receipt or authorized service acceptance establishes what was accepted. The supplier invoice claims an amount for specified goods or services. Matching checks that the same supplier, order line, units, currency and terms explain the claim. For a service, the acceptance record replaces physical goods-receipt evidence where the control is configured that way.",
          "Đơn mua đã duyệt nêu lượng và điều khoản thỏa thuận. Phiếu nhận đã ghi hoặc biên bản nghiệm thu có thẩm quyền xác nhận phần được chấp nhận. Hóa đơn nêu khoản nhà cung cấp yêu cầu trả cho hàng hoặc dịch vụ cụ thể. Đối chiếu kiểm tra đúng nhà cung cấp, dòng đơn, đơn vị tính, đồng tiền và điều khoản hay không. Với dịch vụ, nếu quy trình đã quy định, biên bản nghiệm thu thay cho phiếu nhận hàng vật chất.",
        ),
      ],
      [
        p(
          "Check cumulative accepted and matched quantities",
          "Tính phần đã chấp nhận và đã đối chiếu lũy kế",
        ),
        p(
          "For a line with no tolerance, eligible quantity is the net accepted quantity less the quantity already matched on prior invoices. A second invoice can be smaller than the receipt and still create an exception after earlier matches. Compare in a common unit and do not use the ordered amount as proof of receipt.",
          "Với dòng không cho dung sai, lượng còn đủ căn cứ đối chiếu bằng lượng chấp nhận ròng trừ lượng đã đối chiếu ở các hóa đơn trước. Hóa đơn thứ hai có thể ghi ít hơn phiếu nhận nhưng vẫn vượt phần còn đủ căn cứ. Hãy quy về cùng đơn vị và không lấy số đặt làm bằng chứng đã nhận.",
        ),
      ],
      [
        p(
          "What a match does not authorize",
          "Đối chiếu khớp chưa cho phép làm gì?",
        ),
        p(
          "A match does not establish that the invoice has been posted or paid, nor does it approve a change in bank details. Tax, payment authority and duplicate detection can be separate controls. Practices differ for freight, approved tolerances and non-order invoices; apply the procedure stated for the exercise or organization.",
          "Đối chiếu khớp chưa chứng minh hóa đơn đã ghi sổ hay đã trả tiền, cũng không duyệt thay đổi tài khoản nhận tiền. Thuế, thẩm quyền chi và kiểm tra hóa đơn trùng có thể là kiểm soát riêng. Cách xử lý phí vận chuyển, dung sai và hóa đơn không theo đơn mua tùy quy định; hãy dùng đúng quy trình của bài hoặc tổ chức.",
        ),
      ],
    ],
  },
  {
    key: "exceptions-and-duplicate-controls",
    after: introKey,
    title: p(
      "Quantity, price, and duplicate invoice exceptions",
      "Ngoại lệ về số lượng, đơn giá và hóa đơn trùng",
    ),
    passage: bookChapter(4, "Process: Invoice Verification; Reporting"),
    focus: p(
      "Identify what evidence would resolve a missing receipt, an unexpected price or a duplicate claim.",
      "Xác định chứng cứ để xử lý thiếu phiếu nhận, lệch đơn giá hoặc hóa đơn trùng.",
    ),
    theory: [
      [
        p(
          "Different failures need different owners",
          "Mỗi dạng ngoại lệ cần đúng người xử lý",
        ),
        p(
          "The receiver verifies quantity and acceptance; purchasing checks the agreement and can request an authorized change; payables verifies invoice identity, prior records and approval. In a strict process, hold an unmatched invoice and explain the reason instead of changing whichever field makes the screen pass.",
          "Bộ phận nhận xác minh số lượng và nghiệm thu; bộ phận mua kiểm tra điều khoản và có thể đề nghị sửa theo thẩm quyền; kế toán công nợ kiểm tra danh tính hóa đơn, lịch sử ghi nhận và phê duyệt. Với quy trình nghiêm, tạm giữ hóa đơn không khớp, ghi lý do thay vì sửa tùy ý một trường cho hệ thống báo đạt.",
        ),
      ],
      [
        p(
          "Duplicate checks use identity plus supporting attributes",
          "Kiểm tra trùng bằng mã và thuộc tính hỗ trợ",
        ),
        p(
          "A useful duplicate screen considers the verified supplier, invoice reference and, where needed, date, currency and gross amount. Equal totals can come from different legitimate invoices. An apparent duplicate is a reason to investigate, not a reason to erase the record. Trace prior postings and existing open items before releasing the new claim.",
          "Kiểm tra trùng thường xét nhà cung cấp đã xác minh, số hóa đơn, và khi cần thêm ngày, đồng tiền cùng tổng tiền. Hai hóa đơn hợp lệ khác nhau có thể cùng số tiền. Dấu hiệu trùng là lý do kiểm tra, không phải lý do xóa hồ sơ. Lần theo bút toán trước và khoản còn mở trước khi cho hóa đơn mới đi tiếp.",
        ),
      ],
      [
        p(
          "Tolerance is a defined rule, not discretion",
          "Dung sai là quy tắc, không phải tùy ý",
        ),
        p(
          "A configured tolerance can allow a documented variance within a stated category and limit. It does not authorize bypassing all other controls or changing a purchase order retrospectively. An exception record should preserve the original figures, evidence, decision maker, date, and what ultimately happened.",
          "Dung sai được thiết lập có thể cho phép một mức lệch đã quy định theo loại và giới hạn. Nó không cho phép bỏ mọi kiểm soát khác hay sửa ngược đơn mua. Hồ sơ ngoại lệ cần giữ số gốc, chứng cứ, người quyết định, ngày và kết quả xử lý.",
        ),
      ],
    ],
  },
  {
    key: "payable-versus-payment",
    after: introKey,
    title: p(
      "Posting a payable, paying it, and clearing it",
      "Ghi nhận phải trả, thanh toán và tất toán",
    ),
    passage: bookChapter(4, "Process: Payment; Integration with Accounting"),
    focus: p(
      "Read invoice posting and payment as separate events. Identify where the supplier balance changes.",
      "Đọc ghi hóa đơn và trả tiền như hai sự kiện riêng. Xác định lúc nào số dư nhà cung cấp thay đổi.",
    ),
    theory: [
      [
        p(
          "From invoice posting to an open item",
          "Từ ghi hóa đơn đến khoản còn mở",
        ),
        p(
          "Posting a valid supplier invoice normally creates or increases an amount owed to the supplier. The offset depends on the transaction, policy and any earlier goods-receipt accrual. For an inventory flow, receipt may debit inventory and credit a goods-receipt/invoice-receipt clearing account; the invoice offsets that clearing amount and credits the supplier payable. Do not book the same inventory cost twice.",
          "Ghi hóa đơn nhà cung cấp hợp lệ thường làm phát sinh hoặc tăng số phải trả. Tài khoản đối ứng tùy nghiệp vụ, chính sách và khoản đã ghi khi nhận hàng. Với hàng tồn kho, lúc nhận có thể ghi Nợ hàng tồn và Có tài khoản trung gian nhận hàng–nhận hóa đơn; khi ghi hóa đơn thì giảm số ở tài khoản trung gian và ghi Có phải trả nhà cung cấp. Không ghi trùng giá trị hàng tồn.",
        ),
      ],
      [
        p(
          "Authorization, bank result, and allocation",
          "Phê duyệt, kết quả ngân hàng và phân bổ",
        ),
        p(
          "A payment proposal is a selection of items to pay, not yet a bank settlement. An authorized payment and its result must be linked back to open items. Once allocated, a partial payment reduces the outstanding balance but does not change the original invoice. A rejected transfer must not be treated as settled simply because it appeared in a batch.",
          "Đề nghị thanh toán là danh sách khoản dự kiến trả, chưa phải giao dịch ngân hàng hoàn tất. Khoản chi đã duyệt và kết quả ngân hàng phải được nối lại với khoản còn mở. Khi phân bổ đúng, trả một phần làm giảm số còn nợ nhưng không đổi số tiền gốc. Lệnh chuyển bị từ chối không được coi là đã tất toán chỉ vì có trong lô thanh toán.",
        ),
      ],
      [
        p("Reconcile as of the stated date", "Đối chiếu tại đúng ngày chốt"),
        p(
          "For a simple open balance, use verified posted invoices less applied payments and credits through the cutoff. A disputed or held invoice can be tracked by policy without calling it approved for payment. Reconcile supplier detail with the control account on the same date and currency; include held, reversed and failed items in the explanation, not as duplicate postings.",
          "Để tính số còn nợ trong bài đơn giản, lấy hóa đơn đã ghi hợp lệ trừ khoản trả và giảm trừ đã phân bổ đến ngày chốt. Hóa đơn tranh chấp hoặc tạm giữ có thể được theo dõi theo quy định nhưng không gọi là đã duyệt trả. So chi tiết nhà cung cấp với tài khoản tổng hợp tại cùng ngày và đồng tiền; giải thích khoản tạm giữ, đảo hoặc thất bại mà không ghi trùng.",
        ),
      ],
    ],
  },
];

export const payablesSection: TextbookSection = {
  moduleId: "business-information-systems-payables",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 4: invoice verification, payment and procurement reporting.",
    "Magal và Word, chương 4: kiểm tra hóa đơn, thanh toán và báo cáo mua hàng.",
  ),
  map: p(
    "Read in order: three-way match, exceptions and ownership, then invoice posting and payment settlement. Bring forward the distinction between arrival and acceptance from the preceding section.",
    "Đọc theo thứ tự: đối chiếu ba bên; ngoại lệ và người xử lý; ghi hóa đơn và tất toán. Dùng lại cách phân biệt hàng đến với hàng được chấp nhận ở phần trước.",
  ),
  review: [
    [
      p(
        "The supplier bills 8 units against 12 accepted units, but 6 have already been matched. With no tolerance, does it pass?",
        "Nhà cung cấp ghi 8 đơn vị; đã chấp nhận 12 nhưng đã đối chiếu 6. Không có dung sai, hóa đơn đạt không?",
      ),
      p(
        "No. Only 6 accepted units remain available for invoicing. Hold the new invoice until there is additional verified acceptance or a corrected claim.",
        "Không. Chỉ còn 6 đơn vị đã chấp nhận chưa đối chiếu. Tạm giữ hóa đơn mới đến khi có thêm lượng nghiệm thu được xác minh hoặc hóa đơn sửa lại.",
      ),
    ],
    [
      p(
        "Two supplier invoices have equal totals. What makes an apparent duplicate worth holding?",
        "Hai hóa đơn có tổng tiền bằng nhau. Khi nào nên tạm giữ vì nghi trùng?",
      ),
      p(
        "Check supplier identity, invoice reference and history, then also use date and currency where needed. Equal amounts alone are insufficient.",
        "Kiểm tra danh tính nhà cung cấp, số hóa đơn và lịch sử; khi cần xem thêm ngày và đồng tiền. Chỉ bằng số tiền chưa đủ.",
      ),
    ],
    [
      p(
        "A matched invoice is in an approved payment batch, but the bank rejects the transfer. Can it be marked settled?",
        "Hóa đơn đã khớp có trong lô chi được duyệt, nhưng ngân hàng từ chối lệnh chuyển. Có thể đánh dấu tất toán không?",
      ),
      p(
        "No. Determine the transfer result and correct the payment status. A proposal or approved batch is not proof of payment.",
        "Không. Xác minh kết quả chuyển tiền rồi cập nhật đúng trạng thái. Danh sách đề nghị hay lô được duyệt không phải bằng chứng đã trả.",
      ),
    ],
  ],
  practiceSource: p(
    "Review Ch. 4's invoice and payment stages. SAP Learning provides the open process overview; the LMS exercises are original.",
    "Ôn các bước hóa đơn và thanh toán ở chương 4. Tài liệu SAP mở giải thích quy trình tổng quan; bài tập LMS được soạn riêng.",
  ),
  reviewLinks: [
    bookChapter(4, "Process: Invoice Verification and Payment"),
    bisOpen.procurement,
  ],
};
