import { t } from "./model";

type Text = ReturnType<typeof t>;
type Rewrite = { before: Text; after: Text };
type Revision = Rewrite & { key: string; answer?: Rewrite };

export const openingClarity: readonly Revision[] = [
  {
    key: "check-if-the-funding-trigger-depends-on-a-single-unsettled-backer",
    before: t(
      "A second campaign needs 90. It has 75 cleared, one sponsor pending at 12 and two small pending payments of 4 each. Does clearing only the sponsor work? Give the smallest combination of listed individual payments that clears the threshold.",
      "Chiến dịch khác cần 90. Đã thu 75, nhà tài trợ còn chờ 12 và hai khoản nhỏ còn chờ 4 mỗi khoản. Chỉ thu nhà tài trợ có đủ không? Tìm tổ hợp ít khoản chờ nhất trong danh sách đủ đạt mốc.",
    ),
    after: t(
      "A second campaign needs at least 90 million VND in cleared payments by closing. It has collected 75 million. Three payments are still pending: one sponsor payment of 12 million and two payments of 4 million each. If only the sponsor pays in time, does the campaign qualify? If not, identify the fewest pending payments that together get it over the threshold.",
      "Chiến dịch thứ hai phải thực thu ít nhất 90 triệu đồng trước lúc chốt. Hiện đã thu 75 triệu. Còn ba khoản đang chờ: 12 triệu từ nhà tài trợ và hai khoản 4 triệu. Nếu chỉ tiền nhà tài trợ về kịp, chiến dịch có đạt ngưỡng không? Nếu chưa, cần thu được ít nhất mấy khoản đang chờ, và đó là những khoản nào?",
    ),
  },
  {
    key: "calculate-a-capped-match-on-eligible-cleared-funds",
    before: t(
      "Another sponsor matches the same half of eligible receipts up to 10 million. Settled cash is 30, of which 24 is eligible. Its payment arrives one day before a 42-million invoice. Calculate the available amount and remaining gap.",
      "Một bên khác cũng đối ứng một nửa tiền đủ điều kiện, tối đa 10 triệu. Đã thu 30 triệu, trong đó đủ điều kiện 24. Tiền tài trợ về trước hạn hóa đơn 42 triệu một ngày. Tính số dùng được và số còn thiếu.",
    ),
    after: t(
      "A sponsor will add 50% of eligible receipts, capped at 10 million VND. The workshop has 30 million VND it can spend, of which 24 million qualifies for matching. The sponsor pays one day before a 42-million-VND invoice falls due. How much can the workshop use at the due date, and how much more does it still need?",
      "Nhà tài trợ góp thêm 50% số tiền thu đủ điều kiện, tối đa 10 triệu đồng. Xưởng đã có 30 triệu dùng được, trong đó 24 triệu được tính vào tiền đối ứng. Tiền tài trợ về trước hạn trả hóa đơn 42 triệu một ngày. Đến hạn, xưởng có bao nhiêu tiền dùng được và còn thiếu bao nhiêu?",
    ),
  },
  {
    key: "compare-minimum-order-cost-with-flexible-procurement",
    before: t(
      "At 84 paid orders, A offers to lower its minimum to 90 at the same unit price. Compare total costs and surplus. Is that an unconditional reason to choose A?",
      "Có 84 đơn đã trả. A đề nghị hạ mức đặt tối thiểu xuống 90, giữ giá mỗi bộ. So tổng chi và số dư. Có thể chọn A ngay không cần điều kiện gì khác không?",
    ),
    after: t(
      "The workshop has 84 paid orders, one kit per order. Supplier A offers to lower its minimum order to 90 kits at the original unit price. Supplier B's terms are unchanged. Compare purchase cost in thousands of VND and the number of kits left after filling all 84 orders. What should the workshop verify before choosing A?",
      "Xưởng có 84 đơn đã trả tiền, mỗi đơn một bộ. Nhà cung cấp A đề nghị giảm mức đặt tối thiểu xuống 90 bộ, giữ nguyên đơn giá. Điều khoản của B không đổi. Tính chi phí mua theo nghìn đồng và số bộ còn dư sau khi giao đủ 84 đơn. Trước khi chọn A, xưởng cần xác minh điều gì?",
    ),
  },
  {
    key: "separate-supplier-credit-from-a-refund-available-for-campaign-bills",
    before: t(
      "With 10 cash today, the workshop owes 12 tomorrow and an unrelated 9 next week. The supplier to be paid next week offers a credit of 3 against its invoice only. What changes tomorrow, and what changes next week?",
      "Hôm nay xưởng có 10 tiền mặt, ngày mai phải trả 12 và tuần sau có hóa đơn khác 9. Nhà cung cấp của hóa đơn tuần sau đồng ý giảm 3, chỉ trên hóa đơn đó. Ngày mai đổi gì, tuần sau đổi gì?",
    ),
    after: t(
      "Today the workshop has 10 million VND available. One supplier is owed 12 million tomorrow. A different supplier is owed 9 million next week and offers to reduce only its own invoice by 3 million. Assume the workshop receives no other money by tomorrow. What is tomorrow's shortfall, and what will be due next week?",
      "Hôm nay xưởng có 10 triệu đồng dùng được. Ngày mai phải trả một nhà cung cấp 12 triệu. Tuần sau phải trả một nhà cung cấp khác 9 triệu, nhưng bên đó đồng ý giảm 3 triệu trên chính hóa đơn của họ. Giả sử đến ngày mai không có khoản thu nào khác. Hóa đơn ngày mai còn thiếu bao nhiêu, và tuần sau phải trả bao nhiêu?",
    ),
  },
  {
    key: "budget-a-paid-add-on-using-its-own-cost-and-capacity",
    before: t(
      "New terms set the add-on at 100, fees at 4%, materials at 24, and six minutes per item. The station has 150 free minutes and 28 requests. What count can be confirmed, and how much cash does it leave before staff costs?",
      "Điều khoản mới: giá gói thêm 100, phí 4%, vật liệu 24, mỗi lượt sáu phút. Máy còn 150 phút, có 28 người muốn mua. Có thể xác nhận bao nhiêu lượt, và còn bao nhiêu tiền trước chi phí nhân công?",
    ),
    after: t(
      "In a new offer, each engraved add-on sells for 100 thousand VND. The platform takes 4% of the price, materials cost 24 thousand VND per item, and each item takes six machine minutes. This week 28 customers each request one, but the machine has 150 minutes free. How many can the workshop confirm? If all confirmed buyers pay, how much is left after fees and materials, before labor?",
      "Trong phương án mới, món khắc thêm có giá 100 nghìn đồng. Nền tảng thu 4% trên giá bán, vật liệu tốn 24 nghìn mỗi món và máy cần 6 phút để khắc một món. Tuần này có 28 khách, mỗi người muốn mua một món, nhưng máy chỉ còn trống 150 phút. Xưởng có thể xác nhận bao nhiêu đơn? Nếu tất cả đơn đã xác nhận đều được thanh toán, còn bao nhiêu tiền sau phí và vật liệu, chưa trừ công?",
    ),
  },
  {
    key: "budget-a-packaging-step-cost-when-demand-crosses-a-carton-boundary",
    before: t(
      "At 30 orders with cartons of ten, each extra planned order leaves 70 before packaging. Each new carton costs 165. How many paid extra orders are needed to justify the fourth carton on cash alone?",
      "Đang có 30 đơn, mỗi thùng chứa mười. Mỗi đơn tăng thêm còn 70 trước tiền thùng. Thùng mới tốn 165. Nếu chỉ xét tiền, cần thêm ít nhất bao nhiêu đơn đã trả để đáng mua thùng thứ tư?",
    ),
    after: t(
      "Thirty orders fill three cartons: one kit per order and ten kits per carton. Each additional paid order leaves 70 thousand VND after all costs except the carton. A fourth carton costs 165 thousand VND. How many additional paid orders are needed to cover that cost, and will all of their kits fit in the fourth carton?",
      "Ba mươi đơn lấp đầy ba thùng: mỗi đơn một bộ, mỗi thùng mười bộ. Mỗi đơn bán thêm còn 70 nghìn đồng sau các chi phí khác, chưa trừ tiền thùng. Thùng thứ tư giá 165 nghìn đồng. Cần bán thêm ít nhất bao nhiêu đơn để bù tiền thùng? Số bộ bán thêm đó có xếp vừa thùng thứ tư không?",
    ),
  },
  {
    key: "stress-paid-demand-and-delivery-cost-in-the-same-scenario",
    before: t(
      "At 75 orders and fixed costs of 11,000, what is the highest whole-thousand delivery cost per order that avoids a deficit, keeping the pre-delivery 220 contribution?",
      "Giữ 75 đơn, chi cố định 11.000 và mỗi đơn còn 220 trước tiền giao. Chi phí giao theo nghìn đồng nguyên tối đa mỗi đơn là bao nhiêu để không âm?",
    ),
    after: t(
      "Assume 75 orders are paid, each leaves 220 thousand VND after fees and production but before delivery, and fixed costs are 11,000 thousand VND. What is the highest delivery cost per order, expressed as a whole number of thousands of VND, that leaves a nonnegative total? Check the next higher cost to show why it fails.",
      "Giả sử 75 đơn đã trả tiền. Sau khi trừ phí và chi phí sản xuất, mỗi đơn còn 220 nghìn đồng trước khi trả tiền giao. Tổng chi phí cố định là 11 triệu đồng. Tính mức phí giao cao nhất cho mỗi đơn mà xưởng vẫn không bị thiếu tiền, tính theo bội số của 1.000 đồng. Thử tăng thêm 1.000 đồng mỗi đơn để kiểm tra kết quả.",
    ),
  },
  {
    key: "separate-sunk-costs-from-future-cash-when-reviewing-a-delivery-plan",
    before: t(
      "Start from 30 cash. Completion costs 22 more. Stopping requires 21 refunds and 2 closure costs, but a confirmed tooling resale returns 4 before closing. Which leaves more cash and by how much?",
      "Bắt đầu với 30 tiền mặt. Hoàn thành cần chi thêm 22. Dừng phải hoàn 21 và tốn 2 để đóng, nhưng đã xác nhận bán lại khuôn thu 4 trước lúc đóng. Cách nào còn nhiều tiền hơn và hơn bao nhiêu?",
    ),
    after: t(
      "The workshop has 30 million VND available now. Completing the orders costs another 22 million. Stopping instead requires refunds totaling 21 million and closure costs of 2 million, but the workshop can sell its tooling for 4 million before closure. Assume the sale is confirmed and occurs only if the workshop stops. Calculate the closing cash for each option and the difference.",
      "Xưởng hiện có 30 triệu đồng dùng được. Làm nốt các đơn tốn thêm 22 triệu. Nếu dừng, xưởng phải hoàn tổng cộng 21 triệu và chi 2 triệu để đóng chiến dịch, nhưng bán lại khuôn thu được 4 triệu trước khi đóng. Giả sử việc bán đã được xác nhận và chỉ diễn ra nếu xưởng dừng. Tính số tiền còn lại của mỗi phương án và mức chênh lệch.",
    ),
  },
  {
    key: "compare-positive-budgets-with-day-by-day-financing",
    before: t(
      "Return to day-8 payout. A revised quote lowers the minimum plan's deposit to 6,500 with the same total cost and all other terms unchanged. Build the changed balances and decide whether both plans now fit. Explain the remaining risk if this is only an unsigned quote.",
      "Quay lại tiền về ngày 8. Báo giá sửa giảm cọc phương án đặt tối thiểu còn 6.500, giữ nguyên tổng chi và các điều kiện khác. Lập số dư mới và xét cả hai có trả được đúng hạn không. Nêu rủi ro nếu báo giá chưa được xác nhận.",
    ),
    after: t(
      "Return to the worked example where the platform pays on day 8. In the minimum-order plan only, suppose the deposit on day 2 falls to 6,500 thousand VND; the total supplier bill and all payment dates stay fixed. Recompute the amount still owed on day 10 and update the running balance beside the unchanged flexible plan. Which plan can pay on time, and what changes if the lower deposit is not confirmed?",
      "Quay về ví dụ nền tảng chuyển tiền ngày 8. Chỉ ở phương án đặt tối thiểu, giả sử cọc ngày 2 giảm còn 6,5 triệu đồng; tổng tiền mua và các ngày thu chi không đổi. Tính lại phần phải trả nhà cung cấp ngày 10 rồi cập nhật số dư theo ngày bên cạnh phương án linh hoạt giữ nguyên. Phương án nào trả được đúng hạn? Kết luận đổi thế nào nếu chưa xác nhận mức cọc mới?",
    ),
    answer: {
      before: t(
        "The minimum plan leaves 500 on day 2 and 44,200 on day 8. Days 10 and 13 remain 23,700 and 10,480. Both plans pass these assumptions; without a confirmed change use the original deposit and record the 1,200 gap instead of calling the problem resolved.",
        "Phương án đặt tối thiểu còn 500 ở ngày 2 và 44.200 ở ngày 8. Ngày 10 và 13 vẫn là 23.700 và 10.480. Cả hai đạt theo giả định; nếu chưa xác nhận giảm cọc thì dùng số cọc cũ và vẫn ghi thiếu 1.200, không coi đã giải quyết.",
      ),
      after: t(
        "Use thousands of VND. The total supplier bill is 100 × 270 = 27,000. With a 6,500 deposit, 20,500 remains due on day 10. Starting from 7,000, the minimum plan ends days 2, 8, 10 and 13 at 500, 44,200, 23,700 and 10,480. The unchanged flexible plan ends those days at 1,000, 44,890, 23,170 and 10,090. Both can pay on time under the revised assumption. Until the supplier confirms, keep the original 8,200 deposit: with 7,000 available, the minimum plan still needs another 1,200 by day 2.",
        "Đơn vị: nghìn đồng. Tổng tiền mua là 100 × 270 = 27.000. Đặt cọc 6.500 thì ngày 10 còn phải trả 20.500. Với số dư đầu kỳ 7.000, phương án đặt tối thiểu còn lần lượt 500, 44.200, 23.700 và 10.480 vào cuối các ngày 2, 8, 10 và 13. Phương án linh hoạt giữ nguyên, lần lượt còn 1.000, 44.890, 23.170 và 10.090. Cả hai trả đúng hạn theo giả định mới. Nếu nhà cung cấp chưa xác nhận, vẫn dùng mức cọc cũ 8.200: xưởng có 7.000 nên phương án đặt tối thiểu vẫn thiếu 1.200 vào ngày 2.",
      ),
    },
  },
  {
    key: "select-a-launch-plan-under-a-joint-demand-and-delivery-stress",
    before: t(
      "Finish both remaining rows using the original data. Identify all failed conditions and recommend a plan. For that plan find the fewest stressed orders that still leave 1,000, with disrupted delivery cost unchanged and no change in fixed cost.",
      "Hoàn thành hai dòng còn lại bằng dữ liệu gốc. Chỉ ra mọi điều kiện không đạt và đề xuất một phương án. Với phương án đó, khi giữ nguyên tiền giao lúc gián đoạn và chi cố định, cần ít nhất bao nhiêu đơn khi gián đoạn để vẫn còn 1.000?",
    ),
    after: t(
      "Use the original CSV rates, not the revised Harbor quote. Complete the rows for Terrace and Summit. Mark which plans pass all three conditions: at least 3 million VND left in the base case, at least 1 million VND left under disruption, and enough kits in both cases. Recommend one plan. For that plan, keeping its fixed costs and disrupted per-order costs unchanged, find the smallest number of paid orders under disruption that leaves at least 1 million VND.",
      "Dùng chi phí trong tệp CSV gốc, không dùng báo giá Harbor vừa sửa. Hoàn thành hai dòng Terrace và Summit. Đánh dấu phương án đạt cả ba điều kiện: khi bình thường còn ít nhất 3 triệu đồng, khi gián đoạn còn ít nhất 1 triệu đồng, và đủ bộ để giao trong cả hai tình huống. Đề xuất một phương án. Với phương án đó, giữ nguyên chi phí cố định và chi phí mỗi đơn lúc gián đoạn, tính số đơn đã trả ít nhất để còn đủ 1 triệu đồng.",
    ),
  },
];

export function rewriteOpeningPractice(
  body: string,
  revision: Revision,
  lang: 0 | 1,
) {
  const edits = [revision, ...(revision.answer ? [revision.answer] : [])];
  return edits.reduce((content, { before, after }) => {
    if (content.split(before[lang]).length !== 2)
      throw new Error(`Expected one stock practice passage: ${revision.key}`);
    return content.replace(before[lang], () => after[lang]);
  }, body);
}
