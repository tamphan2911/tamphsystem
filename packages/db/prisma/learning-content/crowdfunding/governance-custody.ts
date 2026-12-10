import { crowdLesson, t } from "./model";

export const readingGovernanceCustody = crowdLesson({
  key: "reconcile-provider-cash-to-campaign-entitlements",
  title: t(
    "Reconcile money held against campaign records",
    "Đối chiếu số tiền thuộc từng chiến dịch",
  ),
  concept: t(
    "Cash at a provider is not automatically money available for a new payout. Reconcile provider movements against the campaign ledger, which records amounts attributed to each campaign. Show timing differences as named items. A net zero discrepancy can conceal equal errors across campaigns.",
    "Tiền đang ở đơn vị thanh toán không tự động dùng được cho khoản chuyển mới. Hãy đối chiếu dòng tiền ở đó với sổ ghi số thuộc từng chiến dịch. Khoản chênh do khác ngày phải được ghi riêng. Chênh lệch tổng bằng 0 vẫn có thể che hai lỗi bù nhau giữa các chiến dịch.",
  ),
  method: t(
    "At day-end Foundry's fictional provider reports 85 million VND, and an outgoing payout of 5 million is already deducted in the campaign ledger but still pending at the provider. The remaining campaign-level recorded amounts are 45 for Workshop A and 35 for Workshop B. Use provider balance minus documented pending outgoing funds as the comparable balance; do not subtract any unconfirmed item. Ignore platform-owned fees and deposits in this exercise.",
    "Cuối ngày, đơn vị thanh toán giả định báo 85 triệu đồng. Khoản chuyển đi 5 triệu đã trừ trong sổ chiến dịch nhưng bên thanh toán vẫn đang xử lý. Số còn được ghi cho A là 45 triệu và B là 35 triệu. Lấy số dư bên thanh toán trừ khoản chuyển đang chờ có chứng từ để so; không tự trừ khoản chưa xác nhận. Bài không tính phí hay tiền thuộc nền tảng.",
  ),
  worked: t(
    "| Measure | Million VND |\n| --- | ---: |\n| Cash visible at provider | 85 |\n| Less independently documented payout pending at provider | 5 |\n| Comparable provider balance | 80 |\n| Total attributed to campaigns (45 + 35) | 80 |\n\nThe difference is zero after accounting for timing. Recheck the pending item on the next statement. Do not send another 5 million simply because the first transfer is still pending. In addition to the total, reconcile campaign assignments against the underlying references.",
    "| Chỉ tiêu | Triệu đồng |\n| --- | ---: |\n| Tiền đang hiển thị ở bên thanh toán | 85 |\n| Trừ khoản chuyển đang chờ, có chứng từ độc lập | 5 |\n| Số dư đã điều chỉnh để so | 80 |\n| Tổng ghi cho các chiến dịch (45 + 35) | 80 |\n\nSau khi điều chỉnh khác thời điểm, hai số không lệch. Kiểm tra lại khoản đang chờ ở sao kê tiếp theo. Không gửi thêm 5 triệu chỉ vì khoản đầu chưa đi xong. Ngoài số tổng, phải đối chiếu khoản ghi cho từng chiến dịch theo mã giao dịch gốc.",
  ),
  variationTitle: t(
    "A balanced aggregate does not authorize a particular recipient",
    "Tổng khớp không tự cho phép trả một người cụ thể",
  ),
  variation: t(
    "Suppose an import changes the campaign amounts to 48 and 32 without changing the total. The ledger still shows 80, yet both campaigns are overstated or understated by 3 million. Investigate the allocation before using the ledger to approve individual releases.",
    "Giả sử nhập dữ liệu làm số của hai chiến dịch đổi thành 48 và 32, tổng vẫn 80. Sổ vẫn cân tổng nhưng từng chiến dịch bị ghi thừa hoặc thiếu 3 triệu. Kiểm tra cách gán tiền trước khi dùng sổ để duyệt từng khoản chuyển.",
  ),
  practice: [
    t(
      "If the provider records the pending 5 million payout the next day and nothing else changes, how do the two comparable totals look?",
      "Nếu hôm sau đơn vị thanh toán ghi nhận khoản chuyển 5 triệu và không có thay đổi khác, hai số dùng để so là bao nhiêu?",
    ),
    t(
      "Provider cash is now 80 and the pending adjustment is zero. The campaign balance is still 80 because it already deducted the transfer.",
      "Tiền ở bên thanh toán còn 80 và không còn khoản chờ để điều chỉnh. Sổ chiến dịch vẫn 80 vì đã trừ khoản chuyển từ trước.",
    ),
  ],
  check: [
    t(
      "What should happen when the aggregate matches but two campaign allocations disagree?",
      "Xử lý thế nào khi tổng khớp nhưng số ghi cho hai chiến dịch bị lệch?",
    ),
    t(
      "Investigate the campaign references before approving those payouts.",
      "Đối chiếu mã giao dịch của từng chiến dịch trước khi duyệt các khoản chuyển đó.",
    ),
    t(
      "Approve all recipients because the grand total is correct.",
      "Duyệt mọi người nhận vì tổng chung đúng.",
    ),
    t(
      "Use the larger amount for each campaign.",
      "Với mỗi chiến dịch, dùng số lớn hơn.",
    ),
  ],
  minutes: 33,
});
