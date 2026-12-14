import { readingBody } from "../reading-structure";
import { p } from "../textbook-path/model";
import { bisOpen, bookChapter } from "./model";

export function bisFulfillmentOpeningDepth(lang: 0 | 1) {
  const chapter = bookChapter(5, "The Fulfillment Process");
  const concept = p(
    "In an ERP system, a sales order records the customer's requested quantity and the seller's commitment. A goods-issue posting records the actual inventory movement. A posted invoice establishes the receivable in this simplified workflow. A later receipt, applied to the invoice, reduces the open balance. Each document answers a different question. A single order can have several deliveries, and one invoice can receive more than one payment. Keep the document IDs, amounts and posting dates separate when checking the chain.",
    "Trong hệ thống ERP, đơn bán hàng ghi số lượng khách đặt và phần người bán cam kết. Phiếu xuất kho ghi nhận số hàng thực tế đã xuất. Trong quy trình giản lược này, hóa đơn đã hạch toán tạo khoản phải thu. Khi tiền về và được cấn vào đúng hóa đơn, số phải thu còn lại mới giảm. Mỗi chứng từ trả lời một câu hỏi khác nhau. Một đơn có thể giao nhiều đợt; một hóa đơn có thể được trả nhiều lần. Khi đối chiếu, theo dõi riêng số chứng từ, giá trị và ngày hạch toán.",
  );
  const method = p(
    "Check quantities first: ordered, issued, billed and still to deliver. Then reconcile the invoice in money terms: posted invoice amount minus credits and payments applied to that invoice. Do not use a quantity or a bank deposit as a substitute for an invoice balance. This example assumes delivery-based billing, with revenue eligible for recognition when billed, and no VAT, discounts or returns. The workflow does not determine accounting treatment for every contract.",
    "Kiểm tra số lượng trước: đã đặt, đã xuất, đã lập hóa đơn và còn phải giao. Sau đó đối chiếu bằng tiền: lấy giá trị hóa đơn đã hạch toán trừ khoản giảm trừ và tiền đã cấn vào chính hóa đơn đó. Không dùng số lượng hàng hoặc một khoản tiền vào ngân hàng để thay số dư phải thu. Ví dụ giả định lập hóa đơn theo lượng đã giao, đủ điều kiện ghi nhận doanh thu khi lập hóa đơn, và không có thuế GTGT, chiết khấu hay hàng trả lại. Quy trình này không quyết định cách hạch toán cho mọi hợp đồng.",
  );
  const reading = p(
    `[Wiley guide for Chapter 5](${chapter[1]}) gives the textbook sequence. Read [SAP's Sell from Stock example](${bisOpen.fulfillment[1]}) for the system workflow and [download the original course notes (English PDF)](/course-materials/further-reading/study-business-information-systems-fulfillment-en.pdf) for a simplified classroom version.`,
    `[Trang hướng dẫn chương 5 của Wiley](${chapter[1]}) cho biết trình tự của giáo trình. Đọc [ví dụ bán hàng có sẵn của SAP](${bisOpen.fulfillment[1]}) để xem quy trình trên hệ thống và [tải tài liệu do khóa học biên soạn (PDF tiếng Việt)](/course-materials/further-reading/study-business-information-systems-fulfillment-vi.pdf) để học với ví dụ giản lược.`,
  );
  const worked = p(
    "A simulated Vietnamese wholesaler takes an order for 100 units at VND 120,000 each; inventory cost is VND 75,000 per unit. It issues and bills 60 units first. The customer pays VND 4.8 million against that invoice. The remaining 40 units have not shipped.",
    "Một nhà bán buôn giả định ở Việt Nam nhận đơn 100 sản phẩm, giá 120.000 đồng mỗi sản phẩm; giá vốn tồn kho là 75.000 đồng mỗi sản phẩm. Doanh nghiệp xuất và lập hóa đơn trước cho 60 sản phẩm. Khách trả 4,8 triệu đồng và khoản tiền được cấn vào hóa đơn này. Còn 40 sản phẩm chưa giao.",
  );
  const table = p(
    "| Document | Calculation | What is still open? |\n| --- | --- | --- |\n| Sales order | 100 units ordered | 100 units to fulfill before shipment |\n| First goods issue | 60 × VND 75,000 = VND 4.5m moves from inventory to cost of goods sold | 40 units to ship |\n| First invoice | 60 × VND 120,000 = VND 7.2m billed | VND 7.2m due before payment |\n| Applied receipt | VND 7.2m − VND 4.8m = VND 2.4m | VND 2.4m still due; 40 units still to ship |",
    "| Chứng từ | Cách tính | Còn việc gì chưa xong? |\n| --- | --- | --- |\n| Đơn bán hàng | Khách đặt 100 sản phẩm | Còn giao 100 sản phẩm trước khi xuất |\n| Phiếu xuất kho đợt đầu | 60 × 75.000 = 4,5 triệu đồng chuyển từ tồn kho sang giá vốn | Còn giao 40 sản phẩm |\n| Hóa đơn đợt đầu | 60 × 120.000 = 7,2 triệu đồng đã lập hóa đơn | Còn thu 7,2 triệu đồng trước khi khách trả |\n| Khoản thu đã cấn vào hóa đơn | 7,2 − 4,8 = 2,4 triệu đồng | Còn thu 2,4 triệu đồng và còn giao 40 sản phẩm |",
  );
  const variation = p(
    "If the 60 units were issued but the invoice failed to post, 40 units would still be due for shipment and 60 issued units would appear in the unbilled-delivery check. There would be no receivable from that failed invoice in this workflow. The action is to investigate and post or correct the invoice, not to create a second goods issue.",
    "Nếu đã xuất 60 sản phẩm nhưng hóa đơn hạch toán lỗi, vẫn còn 40 sản phẩm phải giao. Báo cáo hàng đã xuất chưa lập hóa đơn sẽ có 60 sản phẩm. Trong quy trình này, hóa đơn lỗi chưa tạo khoản phải thu. Cần tìm lỗi rồi hạch toán hoặc sửa hóa đơn, không xuất kho thêm lần nữa.",
  );
  return readingBody({
    concept: concept[lang], method: method[lang], assignedReading: reading[lang],
    worked: worked[lang], visual: table[lang], variation: variation[lang],
    practice: [
      p(
        "The remaining 40 units are shipped and billed the next day at the same price. The customer then remits VND 1.2 million, applied only to the first invoice. Find the cumulative cost of goods sold and the outstanding amount on each invoice. Is the order fully shipped? Is it fully paid?",
        "Ngày hôm sau, doanh nghiệp xuất và lập hóa đơn cho 40 sản phẩm còn lại với cùng mức giá. Sau đó khách trả thêm 1,2 triệu đồng, chỉ cấn vào hóa đơn đầu. Tính giá vốn lũy kế và số còn phải thu trên từng hóa đơn. Đơn hàng đã giao đủ chưa? Khách đã trả hết chưa?",
      ),
      p(
        "Cost of goods sold is VND 4.5m + 40 × VND 75,000 = VND 7.5m. The first invoice has VND 2.4m − VND 1.2m = VND 1.2m outstanding. The second still has 40 × VND 120,000 = VND 4.8m outstanding. The order is fully shipped but not fully paid; total receivables are VND 6m.",
        "Giá vốn lũy kế là 4,5 triệu + 40 × 75.000 = 7,5 triệu đồng. Hóa đơn đầu còn 2,4 − 1,2 = 1,2 triệu đồng. Hóa đơn thứ hai còn 40 × 120.000 = 4,8 triệu đồng. Đã giao đủ nhưng chưa thu đủ; tổng còn phải thu 6 triệu đồng.",
      ),
    ],
  }, lang);
}
