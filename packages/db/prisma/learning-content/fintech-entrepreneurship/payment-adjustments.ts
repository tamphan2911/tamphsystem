import { fintechLesson, source, sources, t } from "./model";

export const paymentAdjustments = fintechLesson({
  key: "keep-reversals-refunds-and-disputes-on-their-own-dates",
  title: t(
    "Keep reversals, refunds and disputes on their own dates",
    "Ghi riêng ngày hủy, hoàn tiền và tranh chấp",
  ),
  concept: t(
    "An authorization reversal cancels an approved attempt before the payment in the simplified workflow used here. A refund is a later return against a completed payment. A dispute is a challenge, not proof that money has already moved. Depending on the service rules, it may later create a temporary withholding or a chargeback. Preserve the original transaction and link later events; replacing the old amount erases the history needed to explain a changed balance.",
    "Trong quy trình đơn giản của bài, hủy duyệt là hủy một yêu cầu đã được chấp nhận trước khi hoàn tất thanh toán. Hoàn tiền là trả lại tiền sau khi thanh toán đã hoàn tất. Tranh chấp là yêu cầu xem lại, chưa chứng minh tiền đã chuyển. Tùy quy tắc dịch vụ, về sau có thể giữ lại tạm thời hoặc thu hồi tiền qua cơ chế tranh chấp. Giữ giao dịch gốc và nối các sự kiện sau; sửa đè số cũ làm mất lịch sử cần để giải thích số dư thay đổi.",
  ),
  method: t(
    "Give each event a transaction reference, type, amount, currency, time and status. Use a separate movement ledger that includes only verified cash entries. Report settled receipts and actual refunds in the period they occur. Track open disputes separately from posted deductions. If two feeds report the same refund, match their references and timing before counting a second movement.",
    "Với mỗi sự kiện, ghi mã giao dịch, loại, số tiền, loại tiền, thời điểm và trạng thái. Dùng sổ luồng tiền riêng chỉ ghi khoản đã xác minh. Báo tiền về và hoàn tiền thật đúng kỳ phát sinh. Theo dõi tranh chấp đang mở riêng với khoản đã bị trừ. Nếu hai nguồn báo cùng khoản hoàn, đối chiếu mã và thời điểm trước khi tính thành hai khoản tiền.",
  ),
  worked: t(
    "A fictional shop receives 400,000 VND on Monday. On Tuesday the customer receives a verified partial refund of 90,000. On Wednesday another 120,000 of the same purchase is disputed, but no deduction has posted. Verified cumulative cash is 310,000 VND at that cutoff. A different authorization for 80,000 reversed before completion never added cash, so it is not a second refund. If a provider report and bank statement show the same 90,000 adjustment, the two records corroborate one movement.",
    "Quầy giả định nhận 400.000 đồng thứ Hai. Thứ Ba xác minh đã hoàn cho khách 90.000 đồng. Thứ Tư có tranh chấp thêm 120.000 của cùng giao dịch, nhưng chưa có khoản trừ. Tại mốc đó, tiền lũy kế đã xác minh còn 310.000 đồng. Một yêu cầu khác 80.000 bị hủy duyệt trước khi hoàn tất, chưa từng làm tiền vào nên không phải khoản hoàn thứ hai. Nếu bảng kê và sao kê đều hiện khoản điều chỉnh 90.000, đó là hai nguồn xác nhận một luồng tiền.",
  ),
  variation: t(
    "If the provider later withholds the disputed 120,000, report it separately using the effective date and account basis shown in the records. Do not mark the dispute resolved merely because the amount was held. Check whether the hold is reflected in the payout balance, bank account, or both so it is not deducted twice.",
    "Nếu sau đó nhà cung cấp giữ lại 120.000 đang tranh chấp, ghi riêng theo ngày hiệu lực và loại số dư trong chứng từ. Không ghi đã giải quyết tranh chấp chỉ vì tiền đã bị giữ. Kiểm khoản giữ nằm trong số dư chờ chi trả, tài khoản ngân hàng hay cả hai báo cáo cùng một khoản để không trừ hai lần.",
  ),
  practice: [
    t(
      "Friday's verified receipt is 600,000 VND. Monday shows a 140,000 VND partial refund in both the provider feed and the bank, under one linked reference. A claim for another 80,000 is open but no deduction has been recorded. An unrelated 50,000 authorization was canceled before capture. Create one row per actual cash movement by date and report total verified net cash at Monday's close. What could change the next day's amount?",
      "Thứ Sáu đã xác minh nhận 600.000 đồng. Thứ Hai cả bảng kê lẫn sao kê đều hiện hoàn một phần 140.000, cùng một mã liên kết. Có tranh chấp thêm 80.000 nhưng chưa ghi khoản trừ. Một yêu cầu khác 50.000 bị hủy trước khi thu. Lập mỗi dòng cho một luồng tiền thật theo ngày, rồi báo tiền ròng đã xác minh cuối thứ Hai. Hồ sơ nào có thể làm đổi số ngày hôm sau?",
    ),
    t(
      "Friday +600,000 and Monday −140,000 are the only verified movements: 460,000 VND net. Match the two refund records without treating them as two payments. The open dispute and canceled authorization do not alter verified bank cash. A later posted deduction or further verified receipt would change the next snapshot; an alert alone would not.",
      "Thứ Sáu +600.000, thứ Hai −140.000 là hai luồng tiền đã xác minh: còn ròng 460.000 đồng. Ghép hai chứng từ hoàn mà không tính thành hai lần. Tranh chấp mở và việc hủy duyệt không đổi tiền ngân hàng đã xác minh. Khoản trừ ghi sổ sau đó hoặc khoản thu mới xác minh sẽ làm đổi ảnh chụp tiếp theo; chỉ có cảnh báo thì chưa.",
    ),
  ],
  reading: source(
    sources.payments,
    "BIS CPMI glossary: settlement and related payment terms",
    t(
      "Keep provider notifications separate from cash effects; the timeline rules in this exercise are hypothetical.",
      "Tách thông báo của nhà cung cấp khỏi ảnh hưởng lên tiền; các mốc trong bài là giả định.",
    ),
  ),
  check: [
    t(
      "A provider export and a bank statement show the same refund reference, date and value. How many cash outflows does this establish?",
      "Bảng kê nhà cung cấp và sao kê có cùng mã hoàn, ngày và số tiền. Xác minh được mấy lượt tiền ra?",
    ),
    t(
      "One, with two matching pieces of evidence.",
      "Một lượt, có hai chứng từ khớp nhau.",
    ),
    t("Two, because there are two records.", "Hai lượt vì có hai bản ghi."),
    t(
      "None, because refund records never represent cash.",
      "Không có lượt nào vì chứng từ hoàn không bao giờ là tiền.",
    ),
  ],
  explanation: t(
    "Reporting is not the same as movement. Matching references can show that two sources record one event.",
    "Báo cáo không phải luồng tiền. Mã khớp cho thấy hai nguồn ghi một sự kiện.",
  ),
  minutes: 22,
});
