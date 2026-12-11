import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const inventoryStock = {
  opening: { units: 10, cost: 20 },
  firstPurchase: { units: 10, price: 28, inboundFreight: 20 },
  firstSale: { units: 12, price: 45 },
  secondPurchase: { units: 10, price: 43 },
  secondSale: { units: 6, price: 50 },
  customerReturn: { units: 1, price: 50 },
  count: 13,
} as const;

export function inventoryWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  const stock = inventoryStock;
  const data = [
    t(
      "| July date | Confirmed event |",
      "| Ngày trong tháng 7 | Nghiệp vụ đã xác nhận |",
    ),
    "| --- | --- |",
    `| 01 | ${t(`Opening stock: ${stock.opening.units} boxes at ${stock.opening.cost} each`, `Tồn đầu kỳ: ${stock.opening.units} hộp, giá vốn ${stock.opening.cost} mỗi hộp`)} |`,
    `| 03 | ${t(`Received ${stock.firstPurchase.units} boxes on credit at ${stock.firstPurchase.price} each; paid ${stock.firstPurchase.inboundFreight} in total for inbound freight`, `Nhập chịu ${stock.firstPurchase.units} hộp, giá mua ${stock.firstPurchase.price} mỗi hộp; đã chi tổng cộng ${stock.firstPurchase.inboundFreight} để vận chuyển hàng về kho`)} |`,
    `| 06 | ${t(`Sold ${stock.firstSale.units} boxes for cash at ${stock.firstSale.price} each`, `Bán thu tiền ngay ${stock.firstSale.units} hộp, giá bán ${stock.firstSale.price} mỗi hộp`)} |`,
    `| 10 | ${t(`Received ${stock.secondPurchase.units} boxes on credit at ${stock.secondPurchase.price} each; no freight charge`, `Nhập chịu ${stock.secondPurchase.units} hộp, giá mua ${stock.secondPurchase.price} mỗi hộp; không có phí vận chuyển`)} |`,
    `| 17 | ${t(`Sold ${stock.secondSale.units} boxes for cash at ${stock.secondSale.price} each`, `Bán thu tiền ngay ${stock.secondSale.units} hộp, giá bán ${stock.secondSale.price} mỗi hộp`)} |`,
    `| 19 | ${t(`Refunded ${stock.customerReturn.price} for one unopened box from the 17 July sale; the box returned to saleable stock`, `Hoàn ${stock.customerReturn.price} cho một hộp còn nguyên từ đơn ngày 17/7 và nhập lại hộp này vào hàng có thể bán`)} |`,
    `| 31 | ${t(`Physical count: ${stock.count} saleable boxes on hand`, `Kiểm kê thực tế: còn ${stock.count} hộp có thể bán`)} |`,
  ].join("\n");
  return [
    readingSection(
      p(
        "Stock records from a stationery store",
        "Sổ hàng của một cửa hàng văn phòng phẩm",
      ),
      [
        t(
          "The store sells one kind of paper box. All amounts are in **thousands of VND**; costs and prices are per box unless given as a total. All receipts and sales are listed. There are no supplier returns, taxes, discounts, or losses in this exercise.",
          "Cửa hàng chỉ bán một loại hộp giấy. Đơn vị: **nghìn đồng**. Giá mua, giá bán tính cho mỗi hộp trừ khi ghi rõ là tổng số tiền. Bảng liệt kê đủ các lần nhập và bán. Bài này không xét trả lại hàng cho nhà cung cấp, thuế, chiết khấu hay hao hụt.",
        ),
        data,
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Reconcile units and compare cost methods",
        "Đối chiếu số hộp và so sánh các cách tính giá xuất kho",
      ),
      t(
        "1. Reconcile the physical count and calculate July net sales. Work out total cost available for sale, including freight.\n2. Under perpetual FIFO, record the 17 July sale and the 19 July return at both selling price and cost. Then calculate July cost of goods sold, ending inventory, and gross profit.\n3. Recalculate those three totals using periodic weighted average and perpetual moving average. Identify when each average can first use the 10 July purchase. Which method changes July cash receipts?",
        "1. Đối chiếu số hộp kiểm kê, tính doanh thu thuần tháng 7 và tổng giá vốn của hàng có thể bán, kể cả phí vận chuyển về kho.\n2. Dùng phương pháp nhập trước, xuất trước kết hợp kê khai thường xuyên. Ghi sổ giao dịch ngày 17/7 và hàng trả lại ngày 19/7 theo cả giá bán lẫn giá vốn. Tính giá vốn hàng bán, hàng tồn cuối kỳ và lợi nhuận gộp tháng 7.\n3. Tính lại ba số trên theo bình quân gia quyền cuối kỳ và bình quân sau mỗi lần nhập. Với mỗi cách, lô nhập ngày 10/7 được đưa vào giá bình quân từ khi nào? Có cách tính giá nào làm thay đổi tiền đã thu trong tháng 7 không?",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Units and sales.** 10 + 10 + 10 − 12 − 6 + 1 = **13** boxes. Net sales = 540 + 300 − 50 = **790**. Cost available = 10 × 20 + (10 × 28 + 20) + 10 × 43 = **930**. The first purchase costs 30 per box after inbound freight.",
      "**Số lượng và doanh thu.** 10 + 10 + 10 − 12 − 6 + 1 = **13** hộp. Doanh thu thuần = 540 + 300 − 50 = **790**. Tổng giá vốn hàng có thể bán = 10 × 20 + (10 × 28 + 20) + 10 × 43 = **930**. Sau khi tính phí vận chuyển, lô nhập thứ nhất có giá vốn 30 mỗi hộp.",
    ),
    t(
      "**FIFO, 17 July.** Debit Cash 300 and credit Sales 300; debit Cost of goods sold 180 and credit Inventory 180 (6 × 30). On 19 July, debit Sales returns 50 and credit Cash 50. The returned box was costed at 30 on 17 July: debit Inventory 30 and credit Cost of goods sold 30. Do not restore stock at the 50 selling price.",
      "**FIFO ngày 17/7.** Ghi Nợ Tiền 300, Có Doanh thu 300; ghi Nợ Giá vốn hàng bán 180, Có Hàng tồn kho 180 (6 × 30). Ngày 19/7, ghi Nợ Hàng bán bị trả lại (tài khoản giảm doanh thu) 50, Có Tiền 50. Hộp trả lại đã xuất theo giá vốn 30, nên ghi Nợ Hàng tồn kho 30, Có Giá vốn hàng bán 30. Không nhập lại theo giá bán 50.",
    ),
    t(
      "| Method | Cost calculation | Cost of goods sold | Ending inventory | Gross profit |\n| --- | --- | ---: | ---: | ---: |\n| Perpetual FIFO | Day 6: 10 × 20 + 2 × 30; days 17/19 net: 5 × 30 | 410 | 520 | 380 |\n| Periodic weighted average | 930 ÷ 30 = 31; 17 net boxes sold × 31 | 527 | 403 | 263 |\n| Perpetual moving average | Day 6: 12 × 25 = 300; after day 10, (200 + 430) ÷ 18 = 35; days 17/19 net: 5 × 35 | 475 | 455 | 315 |",
      "| Cách tính | Cách tính giá vốn | Giá vốn hàng bán | Hàng tồn cuối kỳ | Lợi nhuận gộp |\n| --- | --- | ---: | ---: | ---: |\n| FIFO, kê khai thường xuyên | Ngày 6: 10 × 20 + 2 × 30; ngày 17 và 19, sau khi trừ hộp trả lại: 5 × 30 | 410 | 520 | 380 |\n| Bình quân gia quyền cuối kỳ | 930 ÷ 30 = 31; bán ròng 17 hộp × 31 | 527 | 403 | 263 |\n| Bình quân sau mỗi lần nhập | Ngày 6: 12 × 25 = 300; sau ngày 10, (200 + 430) ÷ 18 = 35; ngày 17 và 19, tính ròng: 5 × 35 | 475 | 455 | 315 |",
    ),
    t(
      "Each cost-of-sales and ending inventory pair adds to 930. The periodic average includes both purchases for the entire month. The moving average uses the second purchase only from 10 July onward, so that purchase cannot change the 6 July cost already recorded. No method changes when or how much cash was collected or refunded.",
      "Mỗi cặp giá vốn hàng bán và tồn cuối kỳ đều cộng được 930. Giá bình quân cuối kỳ dùng cả hai lô nhập cho cả tháng. Giá bình quân sau mỗi lần nhập chỉ dùng lô thứ hai từ ngày 10/7 trở đi, không tính lại giá vốn đã ghi ngày 6/7. Không phương pháp nào làm đổi thời điểm hoặc số tiền đã thu hay đã hoàn.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A shop starts with 6 units at cost 15, buys 4 at cost 25 and sells 8 on credit at 40 each. One unit is returned in saleable condition. Its lot is documented as part of the cost-25 units issued on the sale. No other events. Calculate net sales, perpetual FIFO cost of goods sold, ending stock at FIFO cost, and gross margin. Explain how the return affects the receivable. Amounts are in thousands of VND.",
          "Một cửa hàng tồn đầu kỳ 6 đơn vị, giá vốn 15 mỗi đơn vị; nhập 4 đơn vị với giá vốn 25; bán chịu 8 đơn vị với giá 40. Khách trả lại một đơn vị còn có thể bán được. Chứng từ xác nhận đó là hàng đã xuất theo lô giá vốn 25. Không có nghiệp vụ khác. Tính doanh thu thuần, giá vốn hàng bán theo FIFO kê khai thường xuyên, giá trị tồn cuối kỳ và tỷ suất lợi nhuận gộp. Giải thích khoản phải thu thay đổi thế nào khi khách trả hàng. Đơn vị: nghìn đồng.",
        ),
        p(
          "Net sales and receivables from these events are **280** (320 − 40). FIFO cost originally issued is 6 × 15 + 2 × 25 = 140; restore 25 on the return. Net cost of goods sold is **115**, leaving 3 units at 25 each = **75**. Gross profit is 165, so gross margin = 165 ÷ 280 ≈ **58.9%**. Credit the receivable by 40 on the return; no cash changes hands.",
          "Doanh thu thuần và phải thu từ các nghiệp vụ trên đều là **280** (320 − 40). Giá vốn ban đầu theo FIFO là 6 × 15 + 2 × 25 = 140; khi nhận lại hàng, nhập kho theo giá vốn 25. Giá vốn hàng bán ròng còn **115**; tồn cuối kỳ 3 đơn vị × 25 = **75**. Lợi nhuận gộp 165, tỷ suất lợi nhuận gộp = 165 ÷ 280 ≈ **58,9%**. Khi nhận hàng trả lại, ghi Có Phải thu 40; không phát sinh thu hay chi tiền.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
