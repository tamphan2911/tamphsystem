import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "inquiry-quotation-and-order",
    after: introKey,
    title: p(
      "Inquiry, quotation, buyer purchase order, and seller sales order",
      "Hỏi hàng, báo giá, đơn mua của khách và đơn bán của nhà cung cấp",
    ),
    passage: bookChapter(5, "Process"),
    focus: p(
      "Trace presales to seller order entry. Note which party creates each document.",
      "Theo dõi các bước trước bán đến lập đơn bán; chú ý bên nào tạo từng chứng từ.",
    ),
    companion: {
      passage: bisOpen.sales,
      focus: p(
        "Separate the order stage from physical fulfillment and billing.",
        "Tách giai đoạn đặt hàng khỏi giao hàng thực tế và lập hóa đơn.",
      ),
    },
    theory: [
      [
        p("Steps before an accepted order", "Các bước trước khi xác nhận đơn"),
        p(
          "An inquiry communicates a need, such as price, lead time or available quantities. A quotation is the seller's offer with terms and an expiry, if one is defined. A buyer's purchase order states what the buyer requests under its own authorization. These documents are related, but differ in origin and status. Check the reference and effective terms rather than treating an inquiry as a sale.",
          "Hỏi hàng nêu nhu cầu tìm hiểu như giá, thời gian giao hoặc số lượng có thể cung ứng. Báo giá là đề nghị của bên bán, có điều khoản và thời hạn nếu được quy định. Đơn mua của khách nêu yêu cầu của bên mua theo thẩm quyền của họ. Các chứng từ có liên quan nhưng khác bên lập và trạng thái. Hãy kiểm tra mã tham chiếu và điều khoản có hiệu lực, không coi hỏi hàng là giao dịch đã bán.",
        ),
      ],
      [
        p(
          "From buyer's request to seller's operational record",
          "Từ yêu cầu của khách đến hồ sơ tác nghiệp bên bán",
        ),
        p(
          "The seller's sales order records the buyer, agreed lines and units, delivery expectations and references to the buyer's order or quote. A buyer order and seller order can therefore have different numbers for the same commercial exchange. Order entry does not mean the seller has shipped, invoiced or collected any amount.",
          "Đơn bán của nhà cung cấp ghi khách hàng, dòng hàng và đơn vị đã thống nhất, dự kiến giao hàng và mã đơn mua hay báo giá liên quan. Vì vậy, cùng một giao dịch có thể có số đơn mua khác số đơn bán. Lập đơn không có nghĩa đã xuất hàng, lập hóa đơn hay thu tiền.",
        ),
      ],
      [
        p("When terms differ", "Khi điều khoản không khớp"),
        p(
          "If a purchase order cites an expired quotation or changes quantity, terms or requested date, route the difference for confirmation. Preserve the original document and record the agreed revision. Do not silently copy the latest catalog price over the evidence of what the customer accepted.",
          "Nếu đơn của khách dẫn báo giá đã hết hạn hoặc đổi số lượng, điều khoản hay ngày yêu cầu, chuyển chênh lệch đến người có thẩm quyền xác nhận. Giữ chứng từ gốc và ghi phiên bản đã thống nhất. Không tự lấy giá danh mục mới nhất ghi đè bằng chứng về giá khách đã chấp nhận.",
        ),
      ],
    ],
  },
  {
    key: "partner-roles-and-sales-records",
    after: introKey,
    title: p(
      "Customer roles and the sales document structure",
      "Vai trò khách hàng và cấu trúc chứng từ bán",
    ),
    passage: bookChapter(5, "Organizational Data; Master Data"),
    focus: p(
      "Identify the parties that order, receive, receive the invoice, and pay.",
      "Xác định bên đặt, bên nhận hàng, bên nhận hóa đơn và bên trả tiền.",
    ),
    theory: [
      [
        p(
          "One commercial exchange, several partner roles",
          "Một giao dịch, nhiều vai trò đối tác",
        ),
        p(
          "The sold-to party places the order; the ship-to party receives goods; the bill-to party receives the invoice; the payer is expected to pay. They can be the same entity or differ under agreed customer master and order terms. A delivery address cannot by itself determine who owes payment.",
          "Bên đặt hàng gửi yêu cầu mua; bên nhận hàng nhận hàng; bên nhận hóa đơn nhận chứng từ; bên thanh toán chịu trách nhiệm trả theo thỏa thuận. Một đơn vị có thể giữ cả bốn vai trò, hoặc các vai trò thuộc nhiều bên theo hồ sơ khách hàng và điều khoản đơn. Chỉ địa chỉ giao không cho biết ai phải trả tiền.",
        ),
      ],
      [
        p("Headers, lines, and schedules", "Phần đầu, dòng hàng và lịch giao"),
        p(
          "A sales document header stores information shared by the order, such as customer and currency. A line identifies a product, requested quantity and applicable terms. A line can be split across delivery dates. Keep the seller order, line and schedule identifiers distinct from the buyer's reference so a partial delivery can be tied to the correct promise.",
          "Phần đầu chứng từ bán lưu thông tin chung như khách hàng và đồng tiền. Dòng hàng ghi sản phẩm, lượng yêu cầu và điều kiện áp dụng. Một dòng có thể chia nhiều lịch giao. Phân biệt mã đơn bán, dòng hàng và lịch giao với mã đơn mua của khách để mỗi lần giao một phần nối được với đúng cam kết.",
        ),
      ],
      [
        p(
          "Changes need a recorded effective point",
          "Thay đổi cần ghi mốc có hiệu lực",
        ),
        p(
          "An authorized address correction can change a future shipment, but an already released delivery may need its own adjustment or redirection process. Keep evidence of the version that applied to each shipment. Correcting one role should not automatically change unrelated roles such as payer.",
          "Sửa địa chỉ được duyệt có thể áp dụng cho chuyến giao sắp tới, nhưng chuyến đã phát hành có thể cần quy trình điều chỉnh hay chuyển hướng riêng. Giữ chứng cứ về phiên bản áp dụng cho từng lần giao. Sửa một vai trò không tự động đổi vai trò khác như bên thanh toán.",
        ),
      ],
    ],
  },
  {
    key: "availability-and-credit-decisions",
    after: introKey,
    title: p(
      "Availability promises and credit holds",
      "Xác nhận khả năng giao hàng và giữ đơn do tín dụng",
    ),
    passage: bookChapter(5, "Process; Credit Management"),
    focus: p(
      "Separate quantity and timing decisions from credit authorization.",
      "Tách quyết định về lượng và ngày giao khỏi phê duyệt tín dụng.",
    ),
    companion: {
      passage: bisOpen.orderManagement,
      focus: p(
        "Compare order confirmation and downstream execution; look for availability and blocking checks.",
        "So điều kiện xác nhận đơn với điều kiện thực hiện bước sau; chú ý kiểm tra khả dụng và trạng thái chặn.",
      ),
    },
    theory: [
      [
        p(
          "On-hand is not what you can promise",
          "Có hàng trong kho chưa chắc có thể hứa giao",
        ),
        p(
          "Available-to-promise estimates what can be assigned at a specified location and date under its planning rules. Existing commitments, unusable stock, inbound timing and safety policies matter. In a simplified snapshot with no incoming stock, subtract existing commitments and unavailable units from on-hand stock. A future receipt only changes the date it can actually support.",
          "Lượng có thể cam kết giao là ước tính số hàng có thể phân bổ tại nơi và ngày cụ thể theo quy tắc lập kế hoạch. Cần xét lượng đã cam kết, hàng chưa dùng được, lịch hàng về và chính sách dự trữ. Với ảnh chụp đơn giản không có hàng sắp về, lấy tồn thực tế trừ phần đã cam kết và phần không dùng được. Hàng về sau chỉ hỗ trợ từ ngày thực sự có thể sử dụng.",
        ),
      ],
      [
        p(
          "A credit hold is a separate decision",
          "Chặn tín dụng là quyết định riêng",
        ),
        p(
          "Credit control compares an order with the payer's limit and defined exposure. Existing receivables and other commitments may count according to policy. An order entry can exist with a credit block. Having all units available does not permit bypassing the block. Conversely, being within credit limits does not create stock.",
          "Kiểm soát tín dụng so đơn bán với hạn mức và mức sử dụng tín dụng đã định nghĩa của bên trả tiền. Phải thu hiện tại và các cam kết khác có thể được tính theo quy định. Đơn có thể đã lập nhưng còn bị chặn do tín dụng. Đủ hàng không cho phép bỏ chặn; ngược lại, còn hạn mức không làm phát sinh hàng trong kho.",
        ),
      ],
      [
        p(
          "Record separate states and next actions",
          "Ghi trạng thái riêng và bước tiếp theo",
        ),
        p(
          "Record requested quantity, available quantity and date, unresolved credit status, and any approval. A split or rescheduled promise should state exactly which units are planned for each date and must be communicated if it changes previously agreed terms. A saved order is not an authorization to dispatch.",
          "Ghi lượng khách yêu cầu, lượng và ngày có thể giao, tình trạng tín dụng còn vướng và phê duyệt nếu có. Khi chia chuyến hoặc dời lịch, nêu rõ số lượng từng ngày và thông báo nếu đổi điều khoản đã thống nhất. Đơn đã lưu chưa phải lệnh xuất hàng.",
        ),
      ],
    ],
  },
];

export const salesSection: TextbookSection = {
  moduleId: "business-information-systems-sales",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 5: organizational and master data, fulfillment process through sales order, and credit management.",
    "Magal và Word, chương 5: dữ liệu tổ chức và dữ liệu chủ, quy trình thực hiện đến lập đơn bán và quản lý tín dụng.",
  ),
  map: p(
    "First distinguish presales and order documents, then identify customer roles and the order structure. Use inventory availability and credit as separate checks before fulfillment.",
    "Trước hết phân biệt chứng từ trước bán và chứng từ đặt hàng, sau đó xác định vai trò khách và cấu trúc đơn. Kiểm tra khả dụng và tín dụng riêng trước khi thực hiện giao.",
  ),
  review: [
    [
      p(
        "The buyer sends PO-B15 and the seller creates SO-93. Are they conflicting IDs?",
        "Khách gửi PO-B15 và bên bán lập SO-93. Hai mã có mâu thuẫn không?",
      ),
      p(
        "No. They identify related records from different parties. Keep a reference between the two and confirm they refer to the same agreed order terms.",
        "Không. Hai mã chỉ hai chứng từ liên quan của hai bên. Giữ tham chiếu giữa chúng và xác nhận cùng điều khoản đã thống nhất.",
      ),
    ],
    [
      p(
        "A different branch will receive the shipment. Does the payer automatically change?",
        "Một chi nhánh khác sẽ nhận hàng. Bên thanh toán có tự động đổi không?",
      ),
      p(
        "No. The ship-to and payer roles are separate. Use approved changes for the relevant role and preserve the others unless their own terms change.",
        "Không. Bên nhận hàng và bên thanh toán là hai vai trò riêng. Chỉ sửa vai trò được duyệt; giữ nguyên các vai trò khác nếu điều khoản của chúng không đổi.",
      ),
    ],
    [
      p(
        "The warehouse has stock for the entire order, but credit has blocked release. Is the order ready to dispatch?",
        "Kho đủ hàng cho cả đơn nhưng tín dụng chặn phát hành. Đơn đã sẵn sàng xuất chưa?",
      ),
      p(
        "No. Availability and credit are separate controls. Verify an authorized credit resolution before releasing goods under this rule.",
        "Chưa. Khả dụng và tín dụng là hai kiểm soát riêng. Phải có xử lý tín dụng đúng thẩm quyền trước khi cho xuất theo quy tắc này.",
      ),
    ],
  ],
  practiceSource: p(
    "Review the sales-order and credit topics in Ch. 5. The SAP references are optional English-language illustrations.",
    "Ôn phần đơn bán và tín dụng ở chương 5. Tài liệu SAP tiếng Anh là phần minh họa tùy chọn.",
  ),
  reviewLinks: [
    bookChapter(5, "Process and Credit Management"),
    bisOpen.orderManagement,
  ],
};
