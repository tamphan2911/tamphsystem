import { crowdLesson, t } from "./model";

export const readingGovernanceReversals = crowdLesson({
  key: "classify-a-returned-transfer-without-double-deducting-it",
  title: t(
    "A returned payout restores cash, not approval",
    "Khoản chuyển bị trả về làm tiền tăng lại, không khôi phục phê duyệt",
  ),
  concept: t(
    "When a transfer fails after being posted, distinguish money returned from a new release authorization. Track the original transfer and its reversal as linked but distinct events. Recheck bank destination and applicable conditions before authorizing a replacement.",
    "Khi một khoản chuyển đã ghi sổ nhưng sau đó bị trả về, hãy tách việc tiền về lại khỏi việc duyệt chuyển mới. Ghi giao dịch gốc và bút toán đảo thành hai sự kiện riêng có liên kết. Kiểm tra lại tài khoản nhận và các điều kiện áp dụng trước khi duyệt lần chuyển thay thế.",
  ),
  method: t(
    "A teaching ledger opens with 72 million VND. Foundry records payout P41 of 25 on day 2. On day 3 the provider sends a return notice for the same amount but says credit is pending; on day 4 the returned funds are confirmed and posted as R41 referring to P41. Assume the provider charges no fees and these are the only changes.",
    "Sổ giả định bắt đầu với 72 triệu đồng. Foundry ghi khoản chuyển P41 trị giá 25 triệu ngày 2. Ngày 3, bên thanh toán báo trả về cùng số tiền nhưng đang chờ ghi có. Ngày 4, tiền trả về được xác nhận và ghi sổ bằng R41 gắn P41. Giả sử không có phí hay khoản khác.",
  ),
  worked: t(
    "| Moment | Recognized movement (million VND) | Cash balance | P41 handling |\n| --- | ---: | ---: | --- |\n| Open | — | 72 | Not initiated |\n| Day 2 posted | −25 | 47 | Trace outgoing reference |\n| Day 3 pending return | 0 | 47 | Do not count cash not yet credited |\n| Day 4 return posted | +25 | 72 | Mark returned; no replacement authorized |\n\nThe cash returns to 72 only after evidence of the reversal. To control the retry, keep P41 and R41 attached and validate the destination independently. If the provider feed re-sends R41, treat the exact copy as one return rather than adding 25 twice.",
    "| Mốc | Tiền ghi nhận (triệu đồng) | Số dư | Xử lý P41 |\n| --- | ---: | ---: | --- |\n| Đầu kỳ | — | 72 | Chưa khởi tạo |\n| Ngày 2 ghi chuyển | −25 | 47 | Theo dõi mã giao dịch đi |\n| Ngày 3 chờ tiền trả về | 0 | 47 | Chưa ghi tăng khi chưa có xác nhận |\n| Ngày 4 ghi tiền trả về | +25 | 72 | Đã trả về, chưa duyệt chuyển lại |\n\nSố dư chỉ về 72 sau khi có chứng từ đảo giao dịch. Muốn chuyển lại, giữ liên kết P41 với R41 và xác minh độc lập tài khoản nhận. Nếu tệp từ đơn vị thanh toán phát lại R41, chỉ tính một lần, không cộng 25 lần thứ hai.",
  ),
  variationTitle: t(
    "A fee and a reversal can leave a residual difference",
    "Có phí thì đảo giao dịch có thể không khôi phục nguyên số dư",
  ),
  variation: t(
    "Suppose the provider returns only 24 and documents a 1-million return fee. Balance becomes 71, not 72. Confirm who should bear the fee under the agreement and record it explicitly; do not create an unexplained adjustment just to force the two totals to match.",
    "Nếu bên thanh toán trả về 24 triệu và có chứng từ phí 1 triệu, số dư thành 71, không phải 72. Kiểm tra bên chịu phí theo điều khoản rồi ghi riêng; không tự tạo khoản điều chỉnh không có lý do để ép hai số tổng khớp.",
  ),
  practice: [
    t(
      "A separately approved replacement P42 sends 24 after the fee scenario. Compute closing cash; state which references a reconciliation reviewer should see.",
      "Sau kịch bản có phí, khoản thay thế P42 được duyệt riêng và chuyển 24 triệu. Tính số dư cuối, rồi nêu những mã chứng từ người đối chiếu cần thấy.",
    ),
    t(
      "Closing cash is 71 − 24 = 47. Show original P41, returned R41 and its fee evidence, and separately approved P42. The two outgoing transfers do not imply both reached the recipient.",
      "Cuối kỳ còn 71 − 24 = 47. Trình P41 gốc, R41 trả về và chứng từ phí, cùng P42 đã duyệt riêng. Hai lần chuyển đi không chứng minh người nhận đã nhận cả hai.",
    ),
  ],
  check: [
    t(
      "What permits a second payout after a confirmed return?",
      "Điều gì cho phép chuyển lần hai sau khi đã xác nhận tiền trả về?",
    ),
    t(
      "A fresh review and approval for the replacement, in addition to the returned funds.",
      "Có rà soát và phê duyệt mới cho khoản thay thế, ngoài việc đã nhận tiền trả về.",
    ),
    t(
      "The provider's pending notice on its own.",
      "Chỉ thông báo đang chờ của bên thanh toán.",
    ),
    t(
      "Simply copying the original approval.",
      "Chỉ cần sao lại phê duyệt ban đầu.",
    ),
  ],
  minutes: 35,
});
