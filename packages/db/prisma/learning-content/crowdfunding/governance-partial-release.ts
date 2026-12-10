import { crowdLesson, t } from "./model";

export const readingGovernancePartialRelease = crowdLesson({
  key: "size-a-partial-release-with-a-dispute-reserve",
  title: t(
    "A partial payout can protect a disputed amount without freezing everything",
    "Có thể chuyển một phần mà vẫn giữ đủ tiền đang tranh chấp",
  ),
  concept: t(
    "When policy permits a partial payout, calculate the amount still available after reserving the disputed portion and other documented commitments. A pooled cash total alone cannot justify either the hold or a release. A ceiling is not authorization: still check the eligible obligations and independent approval.",
    "Nếu quy chế cho phép chuyển một phần, tính tiền còn dùng được sau khi giữ riêng số đang tranh chấp và các khoản đã cam kết có chứng từ. Không thể chỉ nhìn số dư chung để quyết định giữ hay chuyển. Số tối đa tính được chưa phải lệnh chi: vẫn phải kiểm tra các khoản đủ điều kiện và phê duyệt độc lập.",
  ),
  method: t(
    "One fictional campaign has 84 million VND in eligible cash after posted outgoing payments. The reserve for open disputes is 22, and the promised but not yet initiated refunds require another 9. These reservations are distinct, neither is already deducted from the starting cash, and payout policy allows undisputed cash to be reviewed separately. The campaign requests 60.",
    "Một chiến dịch giả định có 84 triệu đồng đủ điều kiện sau các khoản chuyển đã ghi giảm. Phải giữ 22 triệu cho tranh chấp chưa giải quyết và 9 triệu cho các khoản đã hứa hoàn nhưng chưa khởi tạo. Hai khoản giữ không trùng nhau và chưa bị trừ vào số 84. Quy chế cho phép rà soát riêng phần không tranh chấp. Chiến dịch xin chuyển 60 triệu.",
  ),
  worked: t(
    "| Item | Million VND |\n| --- | ---: |\n| Eligible opening cash | 84 |\n| Reserve for disputes | −22 |\n| Reserve for refunds not yet posted | −9 |\n| Ceiling for partial release | 53 |\n\nThe 60-million request exceeds the ceiling by 7. A reviewer could consider at most 53 if the recipient is verified, the underlying obligations justify that amount, and policy permits it. Do not release 53 just because the calculation leaves room. Record what remains reserved and link each reserve to its own evidence.",
    "| Khoản mục | Triệu đồng |\n| --- | ---: |\n| Tiền đủ điều kiện ban đầu | 84 |\n| Giữ cho tranh chấp | −22 |\n| Giữ cho khoản hoàn chưa ghi giảm | −9 |\n| Mức tối đa để xét chuyển một phần | 53 |\n\nĐề nghị 60 triệu vượt tối đa 7 triệu. Chỉ có thể xét tới 53 nếu tài khoản đã xác minh, nghĩa vụ đủ điều kiện chứng minh được số đó và quy chế cho phép. Không tự chuyển 53 chỉ vì bảng tính còn đủ. Ghi lại số đang phải giữ và gắn từng khoản với chứng từ riêng.",
  ),
  variationTitle: t(
    "A posted refund reduces cash and the reserve together",
    "Khoản hoàn đã ghi giảm làm giảm cả tiền và phần phải giữ",
  ),
  variation: t(
    "After the 9 million refund posts, eligible cash becomes 75 and the unpaid refund reserve becomes zero. The ceiling stays 75 − 22 = 53. Subtracting 9 again would count the same obligation twice.",
    "Sau khi ghi giảm khoản hoàn 9 triệu, tiền đủ điều kiện còn 75 và khoản dự trù hoàn chưa trả về 0. Mức tối đa vẫn là 75 − 22 = 53. Trừ tiếp 9 triệu sẽ tính cùng một nghĩa vụ hai lần.",
  ),
  practice: [
    t(
      "After that refund posts, evidence clears 6 million of the dispute reserve without paying it out. Calculate the new ceiling and assess the original request of 60.",
      "Sau khi ghi giảm khoản hoàn, chứng từ cho phép thôi giữ 6 triệu trong phần tranh chấp mà chưa chi ra. Tính mức tối đa mới và xét đề nghị 60 triệu ban đầu.",
    ),
    t(
      "The dispute reserve falls to 16 while cash stays at 75. The ceiling is 59, still 1 million below the request. Keep the calculation and evidence attached; the amount rule is not final approval.",
      "Khoản giữ vì tranh chấp còn 16, tiền vẫn 75. Mức tối đa là 59, vẫn thấp hơn đề nghị 1 triệu. Lưu phép tính và chứng từ; đạt điều kiện về số tiền không đồng nghĩa đã được duyệt cuối.",
    ),
  ],
  check: [
    t(
      "When an already reserved refund is posted, what should happen to the unpaid reserve for it?",
      "Khi khoản hoàn đã dự trù được ghi giảm, phần dự trù chưa trả của nó xử lý thế nào?",
    ),
    t(
      "Remove it from the unpaid reserve because cash already reflects the payment.",
      "Bỏ khỏi dự trù chưa trả vì số tiền đã phản ánh khoản chi.",
    ),
    t(
      "Keep the same reserve and subtract it from cash again.",
      "Giữ nguyên dự trù rồi trừ tiền lần nữa.",
    ),
    t(
      "Increase the reserve by the amount paid.",
      "Tăng dự trù đúng bằng số đã trả.",
    ),
  ],
  minutes: 37,
});
