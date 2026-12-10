import { p, type Concept, type TextbookSection } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

const introKey = "introduction";
const concepts: readonly Concept[] = [
  {
    key: "outbound-delivery-and-issue",
    after: introKey,
    title: p(
      "Outbound delivery, picking, and posting goods issue",
      "Chứng từ giao hàng, soạn hàng và ghi nhận xuất kho",
    ),
    passage: bookChapter(5, "Process: Shipment"),
    focus: p(
      "Find where fulfillment records a planned activity, an actual stock movement and a later business event.",
      "Tìm nơi quy trình ghi việc dự kiến, chuyển động tồn kho thực tế và sự kiện nghiệp vụ tiếp theo.",
    ),
    companion: {
      passage: bisOpen.fulfillment,
      focus: p(
        "Identify the event that changes inventory and distinguish it from delivery creation.",
        "Xác định sự kiện làm thay đổi tồn kho và phân biệt với việc tạo chứng từ giao.",
      ),
    },
    theory: [
      [
        p(
          "A delivery is a work document",
          "Chứng từ giao là hồ sơ điều phối công việc",
        ),
        p(
          "An outbound delivery groups items for shipment and carries the order and line references. Picking moves the required quantity into the dispatch workflow; packing prepares it for transport. Creating or printing a delivery document is not evidence that stock has left. A quantity may be reserved and later released, short-picked or split across multiple deliveries.",
          "Chứng từ giao tập hợp các dòng chuẩn bị gửi và giữ mã đơn cùng số dòng tham chiếu. Soạn hàng đưa đúng lượng vào khâu chuẩn bị xuất; đóng gói chuẩn bị cho vận chuyển. Tạo hoặc in chứng từ giao không chứng minh hàng đã ra khỏi kho. Lượng đã giữ chỗ có thể được giải phóng, soạn thiếu hoặc chia nhiều chuyến.",
        ),
      ],
      [
        p(
          "Goods issue records the inventory event",
          "Ghi xuất kho là ghi sự kiện tồn kho",
        ),
        p(
          "Posting goods issue records a confirmed outbound stock movement. In a standard sell-from-stock scenario it reduces warehouse inventory and can debit cost of goods sold and credit inventory. Confirm quantities and reference at posting time. A delivery record shown as planned, or a transport label, should not be counted as another issue.",
          "Ghi nhận xuất kho phản ánh lượng thực xuất đã xác nhận. Trong tình huống bán từ kho chuẩn, nghiệp vụ làm giảm tồn kho và có thể ghi Nợ giá vốn, Có hàng tồn. Hãy xác nhận số lượng và tham chiếu tại lúc ghi. Chứng từ giao đang ở trạng thái dự kiến hoặc nhãn vận chuyển không được tính thêm một lần xuất.",
        ),
      ],
      [
        p(
          "Dispatch does not prove customer receipt",
          "Xuất kho không chứng minh khách đã nhận",
        ),
        p(
          "In transit, goods can be delayed, short-delivered or damaged. If the objective is on-time customer receipt, use proof of delivery or the agreed customer event rather than the issue timestamp. For this chapter, explicitly label whether a quantity represents ordered, issued, received, or billed units.",
          "Khi vận chuyển, hàng có thể chậm, giao thiếu hoặc hư hỏng. Nếu mục tiêu là khách nhận đúng hạn, dùng xác nhận giao hay sự kiện đã thỏa thuận với khách, không dùng giờ xuất kho. Trong chương này, ghi rõ lượng đang nói là đã đặt, đã xuất, khách đã nhận hay đã lập hóa đơn.",
        ),
      ],
    ],
  },
  {
    key: "billing-open-receivables",
    after: introKey,
    title: p(
      "Delivery-based billing and open receivables",
      "Lập hóa đơn theo lượng giao và công nợ phải thu",
    ),
    passage: bookChapter(
      5,
      "Process: Billing; Integration with Other Processes",
    ),
    focus: p(
      "Follow the accounting links from billing and distinguish cash from receivables.",
      "Theo các liên kết hạch toán từ lúc lập hóa đơn và phân biệt tiền với công nợ phải thu.",
    ),
    companion: {
      passage: bisOpen.billing,
      focus: p(
        "Find the document that provides the basis for billing in a delivery-related flow.",
        "Tìm chứng từ làm căn cứ tính tiền trong luồng lập hóa đơn theo giao hàng.",
      ),
    },
    theory: [
      [
        p(
          "Billing has its own trigger and rules",
          "Lập hóa đơn có điều kiện bắt đầu riêng",
        ),
        p(
          "In a delivery-based billing flow, the billing team uses eligible issued or delivered quantity under the contract and process configuration. A single order may generate multiple invoices; a billing document may also group qualifying items. Preserve each delivery-to-invoice relationship to prevent repeat billing and to explain why order, issue and invoice quantities differ.",
          "Trong luồng lập hóa đơn theo giao hàng, bộ phận hóa đơn dùng lượng đã xuất hoặc đã giao đủ điều kiện theo hợp đồng và cấu hình. Một đơn có thể phát sinh nhiều hóa đơn; một hóa đơn cũng có thể gộp nhiều dòng đủ điều kiện. Giữ liên kết chuyến giao với hóa đơn để tránh tính tiền trùng và giải thích vì sao lượng đặt, lượng xuất và lượng tính tiền khác nhau.",
        ),
      ],
      [
        p(
          "Billing can create an open claim",
          "Lập hóa đơn có thể làm phát sinh khoản phải thu",
        ),
        p(
          "In the simplified accrual flow used here, posted billing debits customer receivables and credits sales revenue, excluding taxes. Goods issue and cost of goods sold are separate postings. In a real engagement, revenue timing depends on the applicable accounting requirements and contract, not only on when a system prints an invoice.",
          "Trong luồng dồn tích đơn giản của bài, ghi hóa đơn làm tăng Nợ phải thu khách và tăng Có doanh thu, chưa xét thuế. Xuất kho và giá vốn là bút toán riêng. Trong thực tế, thời điểm ghi doanh thu tùy quy định kế toán và hợp đồng, không chỉ tùy lúc hệ thống in hóa đơn.",
        ),
      ],
      [
        p(
          "Check the remaining billable balance",
          "Kiểm tra lượng còn có thể lập hóa đơn",
        ),
        p(
          "After accounting for approved billing reversals, compare net quantity eligible to bill with net quantity already billed on the same delivery and line. An order can have no quantities left to ship but still have unbilled shipments. An invoice can still be open after the goods were accepted by the buyer.",
          "Sau khi xét các chứng từ đảo đã duyệt, so lượng ròng đủ điều kiện lập hóa đơn với lượng ròng đã lập theo cùng chuyến và dòng. Đơn có thể không còn hàng chờ giao nhưng vẫn có chuyến chưa tính tiền. Hóa đơn có thể còn phải thu dù khách đã nhận hàng.",
        ),
      ],
    ],
  },
  {
    key: "receipts-clearing-and-returns",
    after: introKey,
    title: p(
      "Customer receipts, returns, and linked credits",
      "Thu tiền khách, hàng trả lại và chứng từ giảm phải thu",
    ),
    passage: bookChapter(
      5,
      "Process: Payment; Integration with Other Processes; Reporting",
    ),
    focus: p(
      "Distinguish cash receipt, allocation to an open invoice and exceptions that change the invoice balance.",
      "Phân biệt lúc thu tiền, lúc phân bổ vào hóa đơn mở và ngoại lệ làm đổi số phải thu.",
    ),
    companion: {
      passage: bisOpen.customerPayments,
      focus: p(
        "Trace how an incoming payment is associated with the customer's open item.",
        "Theo dõi cách khoản tiền nhận được nối với khoản còn mở của khách.",
      ),
    },
    theory: [
      [
        p(
          "Payment and invoice settlement are related, not identical",
          "Tiền về và tất toán hóa đơn có liên quan nhưng không đồng nhất",
        ),
        p(
          "A bank record confirms receipt of cash. Allocation associates that cash with a specific customer invoice. A partial payment leaves an open balance; an unapplied payment cannot prove a particular invoice is settled. Maintain the bank reference and verify the payer and invoice link before removing an item from collection follow-up.",
          "Bản ghi ngân hàng xác nhận đã nhận tiền. Phân bổ nối khoản tiền với hóa đơn khách cụ thể. Trả một phần vẫn còn số dư; tiền chưa phân bổ chưa chứng minh hóa đơn nào đã tất toán. Giữ mã ngân hàng, xác minh bên trả và liên kết hóa đơn trước khi bỏ khoản đó khỏi danh sách theo dõi thu hồi nợ.",
        ),
      ],
      [
        p(
          "Returns can affect stock and receivables at different times",
          "Hàng trả có thể tác động tồn kho và phải thu vào hai thời điểm",
        ),
        p(
          "A request to return goods is not a confirmed receipt or an approved credit. A warehouse can receive goods for inspection, with a separate decision on whether to put them back into usable stock. A billing credit linked to the original invoice can reduce the receivable once approved and posted. Under the no-replacement terms in the workshop, a return does not reopen the seller's shipment obligation.",
          "Yêu cầu trả hàng chưa phải hàng đã nhận lại hay khoản giảm nợ đã duyệt. Kho có thể nhận về để kiểm tra, rồi quyết định riêng có đưa lại vào tồn dùng được không. Chứng từ giảm tiền tham chiếu hóa đơn gốc có thể giảm phải thu sau khi duyệt và ghi. Theo điều khoản không giao thay trong bài, hàng trả không làm mở lại nghĩa vụ giao của bên bán.",
        ),
      ],
      [
        p(
          "Reconcile several quantities and dates",
          "Đối chiếu nhiều loại số lượng và mốc ngày",
        ),
        p(
          "Keep ordered, issued, billable, billed, returned, credited and paid amounts distinct. Compare events at a single cutoff by order, delivery and invoice reference. Finance needs open receivables and credits; operations needs shipment and return quantities. A single completed label cannot tell both departments whether all their work is finished.",
          "Phân biệt lượng đặt, đã xuất, đủ căn cứ tính tiền, đã tính tiền, hàng trả, khoản đã giảm và số đã thu. Đối chiếu tại cùng mốc chốt theo mã đơn, giao hàng và hóa đơn. Tài chính cần khoản phải thu và giảm nợ; vận hành cần lượng giao và trả. Một nhãn ‘hoàn tất’ không đủ cho hai bên biết mọi việc của mình đã xong chưa.",
        ),
      ],
    ],
  },
];

export const fulfillmentSection: TextbookSection = {
  moduleId: "business-information-systems-fulfillment",
  introKey,
  coreKeys: [],
  concepts,
  bookRange: p(
    "Magal and Word, Ch. 5: shipment, billing, payment and integration with accounting and warehouse processes.",
    "Magal và Word, chương 5: xuất giao hàng, lập hóa đơn, thu tiền và tích hợp với kế toán và kho.",
  ),
  map: p(
    "Follow delivery creation and goods issue into billing and open receivables. End with partial receipts of cash and returns that can change stock and accounts on different dates.",
    "Theo dõi tạo chứng từ giao và ghi xuất đến lập hóa đơn và công nợ còn mở. Cuối phần xét thu tiền từng phần và hàng trả có thể làm tồn kho và công nợ đổi ở các ngày khác nhau.",
  ),
  review: [
    [
      p(
        "A delivery exists but no goods issue has been posted. Can it prove inventory left the warehouse?",
        "Đã có chứng từ giao nhưng chưa ghi xuất. Có chứng minh hàng đã ra khỏi kho không?",
      ),
      p(
        "No. Check a confirmed inventory movement or dispatch evidence for the exact delivery and quantity.",
        "Không. Hãy kiểm tra nghiệp vụ tồn kho đã xác nhận hoặc chứng cứ xuất theo đúng chuyến và số lượng.",
      ),
    ],
    [
      p(
        "Fourteen items have shipped, ten were billed and no credits or reversals occurred. What remains billable under the exercise rule?",
        "Đã xuất 14 món, lập hóa đơn 10, không giảm hay đảo. Theo quy tắc bài, lượng còn lập hóa đơn là bao nhiêu?",
      ),
      p(
        "Four items. Verify their delivery and line references before billing.",
        "Bốn món. Xác minh mã chuyến giao và dòng trước khi lập hóa đơn.",
      ),
    ],
    [
      p(
        "A buyer returns two goods but the warehouse quarantines them and billing has not posted a credit. Are stock availability and the invoice balance already both corrected?",
        "Khách trả hai món nhưng kho cách ly, bộ phận hóa đơn chưa ghi giảm. Tồn khả dụng và số phải thu đã cùng điều chỉnh chưa?",
      ),
      p(
        "No. The receipt establishes return arrival, not usable stock or an approved receivables credit. Check the stock disposition and billing status independently.",
        "Chưa. Phiếu nhận lại chỉ chứng minh hàng đã về, không chứng minh dùng được hay đã giảm công nợ. Hãy kiểm tra xử lý tồn và trạng thái ghi giảm riêng.",
      ),
    ],
  ],
  practiceSource: p(
    "Use Ch. 5's shipment, billing and payment stages. The SAP pages illustrate separately how delivery and payment records are created.",
    "Ôn xuất giao, hóa đơn và thanh toán ở chương 5. Các trang SAP minh họa riêng cách lập hồ sơ giao hàng và thu tiền.",
  ),
  reviewLinks: [
    bookChapter(5, "Fulfillment Process; Integration"),
    bisOpen.fulfillment,
    bisOpen.customerPayments,
  ],
};
