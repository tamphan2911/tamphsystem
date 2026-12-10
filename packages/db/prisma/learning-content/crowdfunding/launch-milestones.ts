import { crowdLesson, t } from "./model";

export const readingLaunchMilestones = crowdLesson({
  key: "compare-milestone-release-against-the-supplier-calendar",
  title: t(
    "A profitable batch can fail before its first release",
    "Lô hàng có lãi vẫn có thể thiếu tiền trước đợt chuyển đầu",
  ),
  concept: t(
    "A staged release pays funds only when a specified milestone is verified. Map each release and each bill on its actual date; the amount left at the end is not the bridge needed earlier. If an outgoing payment is required to generate milestone evidence, show that dependency explicitly.",
    "Khi chuyển tiền theo đợt, chỉ chuyển sau khi xác minh đạt mốc đã thỏa thuận. Đặt từng khoản chuyển và hóa đơn đúng ngày; tiền còn cuối kỳ không cho biết cần bù thiếu bao nhiêu trước đó. Nếu phải chi tiền trước mới tạo được chứng từ đạt mốc, hãy ghi rõ quan hệ đó.",
  ),
  method: t(
    "A workshop opens day 0 with 8 million VND. It has a 24 million supplier deposit on day 2. Under a stated policy it expects 30 million on day 5 after a materials check and 20 million on day 20 after dispatch; the check cannot happen before the deposit. It owes 27 million for dispatch on day 18. Assume no other cash movements, and treat a negative value as an unfunded plan, not an allowed overdraft.",
    "Ngày 0 xưởng có 8 triệu đồng. Ngày 2 phải đặt cọc nhà cung cấp 24 triệu. Theo quy trình giả định, dự kiến nhận 30 triệu ngày 5 sau khi xác minh vật tư, rồi 20 triệu ngày 20 sau khi gửi hàng. Không kiểm tra vật tư được trước khi đặt cọc. Ngày 18 phải trả 27 triệu cho khâu gửi hàng. Giả sử không có dòng tiền khác; số âm thể hiện kế hoạch chưa đủ tiền, không phải được phép thấu chi.",
  ),
  worked: t(
    "| Day | Event | Change, million VND | Planned balance before financing |\n| --- | --- | ---: | ---: |\n| 0 | Cash opening | 8 | 8 |\n| 2 | Supplier deposit | −24 | −16 |\n| 5 | Materials milestone | +30 | 14 |\n| 18 | Dispatch bill | −27 | −13 |\n| 20 | Dispatch milestone | +20 | 7 |\n\nThe later cash total is positive, but the minimum running balance is −16. If a bridge is available continuously from before day 2 through day 20, costs nothing in this simplified case and all events occur, the minimum committing amount is 16 million. If it must be repaid before the dispatch bill, a second gap reappears. Do not count a milestone before the evidence that triggers it.",
    "| Ngày | Sự kiện | Thay đổi (triệu đồng) | Số dư dự kiến chưa tính vốn bù thiếu |\n| --- | --- | ---: | ---: |\n| 0 | Tiền đầu kỳ | 8 | 8 |\n| 2 | Đặt cọc nhà cung cấp | −24 | −16 |\n| 5 | Đạt mốc kiểm tra vật tư | +30 | 14 |\n| 18 | Trả chi phí gửi hàng | −27 | −13 |\n| 20 | Đạt mốc gửi hàng | +20 | 7 |\n\nTiền còn cuối kỳ dương nhưng số dư lũy kế thấp nhất là −16. Nếu có vốn bù thiếu liên tục từ trước ngày 2 tới ngày 20, không mất phí trong bài và mọi sự kiện đúng kế hoạch, cần cam kết tối thiểu 16 triệu. Nếu phải trả lại trước hóa đơn gửi hàng, sẽ thiếu lần nữa. Không tính tiền theo mốc trước khi có chứng từ đạt mốc.",
  ),
  variationTitle: t(
    "Renegotiating the first bill may expose a different bottleneck",
    "Đổi lịch hóa đơn đầu có thể lộ điểm thiếu khác",
  ),
  variation: t(
    "Suppose the supplier accepts 6 million on day 2 and 18 million on day 6, and that smaller deposit suffices for the check. The days 2 and 6 balances become 2 and 14, but the day-18 balance remains −13. The required bridge drops to 13 million, not zero.",
    "Giả sử nhà cung cấp nhận 6 triệu ngày 2 và 18 triệu ngày 6, và 6 triệu đủ để tổ chức kiểm tra vật tư. Số dư ngày 2 và 6 thành 2 và 14; ngày 18 vẫn −13. Vốn bù thiếu cần có giảm còn 13 triệu, chưa về 0.",
  ),
  practice: [
    t(
      "Keep the original supplier deposit and change only the dispatch invoice from day 18 to day 21, after the release. What is the new lowest balance and final balance if the contractor agrees and dispatch evidence can still be supplied before payment?",
      "Giữ tiền cọc ban đầu, chỉ chuyển hóa đơn gửi hàng từ ngày 18 sang ngày 21, sau đợt chuyển tiền. Nếu bên vận chuyển đồng ý và vẫn cung cấp được chứng từ gửi trước khi được trả, số dư thấp nhất và cuối kỳ là bao nhiêu?",
    ),
    t(
      "The first gap stays at −16 on day 2. From day 5 the balance is 14, then 34 on day 20 and 7 after day 21. Delaying the second invoice eliminates the later gap but not the first.",
      "Vẫn thiếu 16 triệu ngày 2. Từ ngày 5 có 14, ngày 20 lên 34 và sau ngày 21 còn 7. Dời hóa đơn thứ hai xóa khoảng thiếu sau nhưng không giải quyết ngày 2.",
    ),
  ],
  check: [
    t(
      "Which number measures the largest funding need in the original plan before any bridge?",
      "Số nào cho biết cần bù thiếu nhiều nhất trong phương án gốc?",
    ),
    t(
      "16 million, the magnitude of the lowest running balance.",
      "16 triệu, tức độ lớn của số dư thấp nhất.",
    ),
    t(
      "7 million, the final positive balance.",
      "7 triệu, là số dư cuối dương.",
    ),
    t(
      "50 million, the sum of both planned releases.",
      "50 triệu, tổng hai đợt dự kiến nhận.",
    ),
  ],
  minutes: 39,
});
