import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "requisition-and-purchase-order",
    after: introKey,
    title: p(
      "Purchase requisitions, approvals, and purchase orders",
      "Yêu cầu mua, phê duyệt và đơn mua hàng",
    ),
    passage: bookChapter(4, "The Procurement Process"),
    focus: p(
      "Locate the documents for internal demand, authorized ordering and receiving.",
      "Tìm chứng từ ghi nhu cầu nội bộ, đặt hàng được duyệt và nhận hàng.",
    ),
    companion: {
      passage: bisOpen.procurement,
      focus: p(
        "Trace the order of procurement steps; note what is not yet a supplier invoice.",
        "Theo dõi thứ tự các bước mua hàng, chỉ ra bước nào chưa phải hóa đơn nhà cung cấp.",
      ),
    },
    theory: [
      [
        p("Demand is not an order", "Có nhu cầu chưa có nghĩa đã đặt hàng"),
        p(
          "A purchase requisition is an internal request for a material or service. It records what is needed, the amount, when it is required and often the requesting cost object. Approval authorizes a person or team to act within the rules; it does not by itself send a commitment to a supplier. The requester and purchasing buyer can therefore be different people.",
          "Yêu cầu mua là hồ sơ nội bộ đề nghị mua vật tư hoặc dịch vụ. Hồ sơ nêu cần mua gì, số lượng, khi nào cần và thường nêu nơi chịu chi phí. Phê duyệt cho phép người hoặc bộ phận tiến hành theo quy định; nó không tự gửi cam kết mua ra nhà cung cấp. Vì thế, người yêu cầu và nhân viên đặt mua có thể là hai người khác nhau.",
        ),
      ],
      [
        p(
          "The purchase order records what was authorized",
          "Đơn mua ghi nội dung đặt đã được duyệt",
        ),
        p(
          "A purchase order identifies the supplier, items or services, quantities, agreed terms and delivery expectations. The header carries information shared by all lines. Each line can have its own product or service, unit, date and price. Depending on the business rules, a buyer sends only an authorized order to the supplier; a saved draft is not evidence of a commitment.",
          "Đơn mua xác định nhà cung cấp, hàng hóa hoặc dịch vụ, số lượng, điều kiện đã thống nhất và thời hạn giao dự kiến. Phần đầu chứng từ ghi thông tin chung của mọi dòng. Từng dòng có thể có mặt hàng hoặc dịch vụ, đơn vị, ngày giao và đơn giá riêng. Tùy quy định, bộ phận mua chỉ gửi đơn được duyệt cho nhà cung cấp; bản nháp đã lưu chưa phải bằng chứng cam kết mua.",
        ),
      ],
      [
        p("A change needs the same controls", "Thay đổi cũng cần kiểm soát"),
        p(
          "An approved order may need to change when demand, quantities or dates change. Preserve the prior version, record why, and obtain a new approval when policy requires it. A buyer who edits the agreed price after a receipt should not quietly erase the original ordering evidence just to make a later invoice match.",
          "Đơn đã duyệt có thể phải sửa khi nhu cầu, số lượng hoặc ngày giao đổi. Giữ phiên bản trước, ghi lý do và xin duyệt lại khi quy định yêu cầu. Nếu sửa đơn giá đã thỏa thuận sau khi nhận hàng, nhân viên mua không được âm thầm xóa căn cứ đặt hàng ban đầu chỉ để hóa đơn sau đó khớp.",
        ),
      ],
    ],
  },
  {
    key: "procurement-organizational-data",
    after: introKey,
    title: p(
      "Purchasing roles, supplier records, and units",
      "Vai trò mua hàng, hồ sơ nhà cung cấp và đơn vị tính",
    ),
    passage: bookChapter(4, "Organizational Data; Master Data"),
    focus: p(
      "Distinguish the purchasing unit, the location receiving the order and the supplier or material master record.",
      "Phân biệt đơn vị mua, nơi nhận đơn giao và hồ sơ chủ nhà cung cấp hoặc vật tư.",
    ),
    theory: [
      [
        p(
          "Procurement involves different responsibilities",
          "Mua hàng có nhiều trách nhiệm khác nhau",
        ),
        p(
          "The requester specifies the need; an authorized approver decides whether it can proceed; a buyer places or changes the order; and a receiver verifies what arrived. Accounts payable uses that evidence downstream. The same organizational label in a small operation does not remove the need to record who took each accountable action.",
          "Người yêu cầu nêu nhu cầu; người có thẩm quyền quyết định có được mua không; nhân viên mua lập hoặc sửa đơn; bộ phận nhận xác minh hàng thực đến. Kế toán công nợ dùng bằng chứng đó ở bước sau. Doanh nghiệp nhỏ có thể gộp tên bộ phận, nhưng vẫn cần ghi ai thực hiện mỗi thao tác chịu trách nhiệm.",
        ),
      ],
      [
        p(
          "Shared records make references meaningful",
          "Dữ liệu dùng chung giúp mã tham chiếu có nghĩa",
        ),
        p(
          "A supplier master identifies the counterparty; a material master identifies what is purchased; a plant or warehouse identifies where the goods belong. Use the order and line as the transaction reference. Record the unit of measure at each step. If orders use cases and the warehouse uses pieces, use an approved product-specific conversion before comparing quantities.",
          "Hồ sơ chủ nhà cung cấp nhận diện đối tác; hồ sơ vật tư cho biết hàng mua là gì; mã cơ sở hoặc kho xác định nơi hàng thuộc về. Dùng mã đơn và số dòng để tham chiếu giao dịch. Ghi đơn vị tính ở từng bước. Nếu đơn mua dùng thùng còn kho dùng chiếc, hãy quy đổi theo hệ số riêng của mặt hàng đã được duyệt trước khi đối chiếu.",
        ),
      ],
      [
        p(
          "Do not infer terms from the latest master data",
          "Không lấy dữ liệu chủ hiện tại thay điều kiện đã đặt",
        ),
        p(
          "A default delivery address or material description can change. The accepted order line needs the location, description and terms applicable to the transaction. Verify the relevant order record rather than assuming that the newest master value was also in force when the order was released.",
          "Địa chỉ giao mặc định hoặc tên mô tả vật tư có thể thay đổi. Dòng đơn đã được chấp nhận cần giữ địa điểm, mô tả và điều kiện áp dụng cho giao dịch. Hãy kiểm tra nội dung đơn liên quan, không mặc định dữ liệu chủ mới nhất đã có hiệu lực lúc phát hành đơn.",
        ),
      ],
    ],
  },
  {
    key: "goods-receipt-and-service-acceptance",
    after: introKey,
    title: p(
      "Goods receipt, service acceptance, and rejection",
      "Nhận hàng, nghiệm thu dịch vụ và từ chối",
    ),
    passage: bookChapter(4, "Key Concepts; Process"),
    focus: p(
      "Compare the evidence that proves the business accepted the goods or service with the order that authorized it.",
      "So bằng chứng cho thấy doanh nghiệp đã chấp nhận hàng hoặc dịch vụ với đơn cho phép mua.",
    ),
    theory: [
      [
        p(
          "Physical arrival and acceptance are different",
          "Hàng đến và hàng được chấp nhận là hai việc khác nhau",
        ),
        p(
          "A goods receipt records the observed delivery against an authorized order line. Depending on the process, delivered quantities may be accepted, quarantined or rejected. A dock signature proves arrival; it does not always prove every unit meets the order requirements or is available for issue.",
          "Phiếu nhận hàng ghi hàng thực đến theo dòng đơn mua đã duyệt. Tùy quy trình, số hàng giao có thể được chấp nhận, tạm cách ly hoặc từ chối. Ký nhận tại cửa kho chứng minh có hàng đến, không phải lúc nào cũng chứng minh mọi đơn vị đạt yêu cầu hay đã có thể xuất dùng.",
        ),
      ],
      [
        p(
          "Service acceptance uses different evidence",
          "Nghiệm thu dịch vụ cần chứng cứ khác",
        ),
        p(
          "A service does not normally enter stock. The responsible person verifies the agreed unit of work, hours or milestone and records what was accepted. A time sheet or delivery note can support the check, but the person certifying completion should still act under the authority of the order and record exceptions.",
          "Dịch vụ thường không nhập tồn kho. Người phụ trách kiểm tra khối lượng, số giờ hoặc mốc công việc theo thỏa thuận và ghi phần đã nghiệm thu. Bảng giờ hay giấy giao việc có thể làm căn cứ, nhưng người nghiệm thu vẫn phải thực hiện theo thẩm quyền của đơn và ghi rõ ngoại lệ.",
        ),
      ],
      [
        p(
          "Keep evidence of what did not pass",
          "Lưu bằng chứng về phần không đạt",
        ),
        p(
          "When only part of a delivery is usable, record the arrived, accepted and rejected values separately. The supplier can later replace or dispute the rejected units. Whether the remainder stays open or is formally cancelled depends on your organization and the order terms. Do not use a correction that hides what was initially received.",
          "Nếu chỉ một phần lô giao dùng được, ghi riêng lượng đến, lượng chấp nhận và lượng bị từ chối. Nhà cung cấp có thể giao bù hoặc tranh luận về phần không đạt. Phần còn lại giữ mở hay hủy chính thức tùy quy định và điều kiện của đơn. Không sửa theo cách che mất số lượng thực nhận ban đầu.",
        ),
      ],
    ],
  },
  {
    key: "partial-receipts-and-open-quantity",
    after: introKey,
    title: p(
      "Partial receipts and quantities still open",
      "Nhận từng phần và số lượng còn chờ",
    ),
    passage: bookChapter(4, "Process; Reporting"),
    focus: p(
      "Find how procurement reporting uses receipt history and the identity of an open purchase-order item.",
      "Xem báo cáo mua hàng sử dụng lịch sử nhận và thông tin về từng dòng đơn còn mở như thế nào.",
    ),
    theory: [
      [
        p("Reconcile per line", "Đối chiếu theo từng dòng"),
        p(
          "For an approved order with no permitted overdelivery and no cancellations, open delivery quantity is ordered quantity minus net accepted quantity for that line. Net accepted quantity deducts any reversal already posted. Do not sum rows of different products or units or treat an arrival that failed inspection as accepted quantity.",
          "Với đơn đã duyệt, không cho giao vượt và không có phần hủy, lượng còn chờ giao bằng lượng đặt trừ lượng chấp nhận ròng của từng dòng. Lượng ròng đã trừ các bút toán hoặc chứng từ đảo đã ghi. Không cộng dòng khác mặt hàng hay đơn vị, cũng không tính hàng kiểm tra không đạt vào lượng chấp nhận.",
        ),
      ],
      [
        p(
          "Different stages have different open balances",
          "Mỗi công đoạn có một số dư mở khác nhau",
        ),
        p(
          "An order line can be partly open for delivery and still have accepted units ready for invoice matching. Conversely, a fully delivered order may have no open delivery quantity but may still be unbilled or unpaid. Distinguish quantity outstanding, quantity eligible to match, and unpaid value. Each relies on a different set of records.",
          "Một dòng có thể còn chờ giao một phần nhưng đã có lượng đủ điều kiện đối chiếu hóa đơn. Ngược lại, đơn đã giao đủ có thể không còn lượng chờ giao nhưng chưa có hóa đơn hoặc chưa trả tiền. Phân biệt số lượng còn phải giao, số lượng đủ căn cứ đối chiếu và số tiền chưa thanh toán. Mỗi đại lượng dựa vào một nhóm chứng từ khác nhau.",
        ),
      ],
      [
        p(
          "Review exceptions instead of forcing closure",
          "Xử lý ngoại lệ thay vì ép đóng đơn",
        ),
        p(
          "If a supplier cannot fulfill the last units, close or revise the remainder only with a documented decision. If records show acceptance beyond the ordered quantity, verify whether the difference is a duplicate, a unit mismatch or an authorized tolerance. Neither an overdelivery nor an obsolete open line should be silently hidden in a total.",
          "Nếu nhà cung cấp không giao được phần cuối, chỉ đóng hoặc sửa phần còn lại khi có quyết định được lưu. Nếu hồ sơ ghi chấp nhận nhiều hơn số đặt, hãy xác minh là do ghi trùng, sai đơn vị hay dung sai đã được duyệt. Không giấu lượng giao vượt hoặc dòng mở đã hết hiệu lực trong một số tổng.",
        ),
      ],
    ],
  },
];

export const procurementSection: TextbookSection = {
  moduleId: "business-information-systems-procurement",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 4: organizational and master data, and procurement steps through goods receipt or service acceptance.",
    "Magal và Word, chương 4: dữ liệu tổ chức, dữ liệu chủ và các bước mua hàng đến khi nhận hàng hoặc nghiệm thu dịch vụ.",
  ),
  map: p(
    "Read in order: requisition and order; purchasing roles and units; receipt and service acceptance; partial delivery and remaining quantities. Invoice and payment come next.",
    "Đọc lần lượt: yêu cầu và đơn mua; vai trò và đơn vị tính; nhận hàng và nghiệm thu; giao một phần và số lượng còn chờ. Hóa đơn và thanh toán học ở phần sau.",
  ),
  review: [
    [
      p(
        "An internal requisition was approved. Does that prove a supplier was sent an order?",
        "Yêu cầu mua nội bộ được duyệt. Có chứng minh nhà cung cấp đã nhận đơn không?",
      ),
      p(
        "No. The approval covers the internal request; trace the authorized purchase order and its transmission separately.",
        "Không. Phê duyệt áp dụng cho yêu cầu nội bộ; hãy kiểm tra riêng đơn mua được duyệt và việc gửi đi.",
      ),
    ],
    [
      p(
        "Two lines contain the same material but different dates. What should the receipt record refer to?",
        "Hai dòng cùng vật tư nhưng khác ngày giao. Phiếu nhận cần tham chiếu gì?",
      ),
      p(
        "Record the purchase order and its specific line, plus the applicable accepted quantity and unit. The material code alone is ambiguous.",
        "Ghi mã đơn mua và số dòng cụ thể, cùng số lượng chấp nhận và đơn vị tương ứng. Chỉ mã vật tư không xác định được dòng.",
      ),
    ],
    [
      p(
        "Should eight accepted service hours increase warehouse stock by eight?",
        "Nghiệm thu tám giờ dịch vụ có làm tồn kho tăng tám đơn vị không?",
      ),
      p(
        "No. Record service acceptance using the agreed hours or milestone and relevant approval. No physical stock is created by these hours.",
        "Không. Ghi nghiệm thu theo số giờ hoặc mốc đã thỏa thuận, kèm phê duyệt cần thiết. Số giờ không tạo tồn kho vật chất.",
      ),
    ],
    [
      p(
        "Ten units were ordered, eight arrived, and two of the eight were rejected. With no tolerances or cancellation, what remains open and what is eligible to match?",
        "Đặt 10 đơn vị; giao đến 8 và 2 trong 8 không đạt. Không áp dung sai hay hủy, còn chờ bao nhiêu và đủ căn cứ đối chiếu bao nhiêu?",
      ),
      p(
        "Six are accepted. Four remain open; the accepted six can serve as receipt evidence, subject to the invoice control.",
        "Chấp nhận 6 đơn vị. Còn chờ 4; 6 đã nhận đạt là căn cứ nhận hàng, còn phải qua kiểm soát hóa đơn.",
      ),
    ],
  ],
  practiceSource: p(
    "In Ch. 4, revisit the authorization and receiving steps. The SAP companion is open; these LMS questions are original.",
    "Ôn các bước phê duyệt và nhận hàng ở chương 4. Tài liệu SAP đọc miễn phí; các câu hỏi trên LMS được soạn riêng.",
  ),
  reviewLinks: [
    bookChapter(4, "The Procurement Process; Reporting"),
    bisOpen.procurement,
  ],
};
