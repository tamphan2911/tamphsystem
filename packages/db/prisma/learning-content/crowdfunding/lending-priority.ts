import { crowdLesson, t } from "./model";

export const readingLendingPriority = crowdLesson({
  key: "allocate-net-recoveries-under-priority-and-pro-rata-rules",
  title: t(
    "Who bears the loss when cash is not shared pro rata?",
    "Ai chịu phần lỗ khi không chia tiền theo tỷ lệ góp vốn?",
  ),
  concept: t(
    "Two funders can finance one loan and still have different recovery rights. A priority rule pays an earlier claim first, while a pro-rata rule divides the available recovery by a stated weight. Identify which costs come out first and cap payment at the claim in this exercise. The written terms, not the label on a platform, establish the rule.",
    "Hai bên cùng tài trợ một khoản vay vẫn có thể có quyền thu hồi khác nhau. Quy tắc ưu tiên trả bên đứng trước trước; quy tắc theo tỷ lệ chia tiền thu hồi theo tỷ trọng đã nêu. Xác định chi phí nào bị trừ trước và chỉ trả tối đa bằng quyền đòi trong bài. Cách chia do điều khoản, không phải nhãn trên nền tảng, quyết định.",
  ),
  method: t(
    "A fund supplies 60 million VND and small investors supply 40 million; both claims are for principal only. Gross recovery is 75 million and the contract deducts 5 million collection costs before allocating the balance. Compare a senior claim for the fund with pro-rata sharing in proportion to original principal.",
    "Một quỹ cấp 60 triệu đồng và nhóm nhà đầu tư nhỏ cấp 40 triệu; hai bên chỉ đòi gốc. Thu hồi gộp 75 triệu, hợp đồng trừ 5 triệu chi phí trước khi chia. So phương án quỹ được trả trước với phương án chia theo tỷ trọng gốc ban đầu.",
  ),
  worked: t(
    "| Rule, 70 million to distribute | Fund receives | Small investors receive | Fund loses | Small investors lose |\n| --- | ---: | ---: | ---: | ---: |\n| Fund paid first | 60 | 10 | 0 | 30 |\n| Pro rata (60% / 40%) | 42 | 28 | 18 | 12 |\n\nUnder priority, the fund has 60 paid and leaves 70 − 60 = 10 for others. Under sharing, 70 × 60% = 42 and the remainder is 28. Both allocate the same 70 with 30 total principal lost. The rule moves losses between parties; it does not increase total recovery.",
    "| Quy tắc, có 70 triệu để chia | Quỹ nhận | Nhóm nhỏ nhận | Quỹ mất | Nhóm nhỏ mất |\n| --- | ---: | ---: | ---: | ---: |\n| Trả quỹ trước | 60 | 10 | 0 | 30 |\n| Theo tỷ lệ (60% / 40%) | 42 | 28 | 18 | 12 |\n\nTrả ưu tiên thì quỹ nhận 60, còn 70 − 60 = 10 cho bên kia. Chia theo tỷ lệ thì quỹ nhận 70 × 60% = 42, còn lại 28. Cả hai đều chia đúng 70 triệu và mất tổng 30 triệu gốc. Quy tắc đổi bên chịu lỗ chứ không làm tăng tiền thu hồi.",
  ),
  variationTitle: t(
    "A priority claim is not a guarantee",
    "Có quyền ưu tiên không đồng nghĩa được bảo đảm",
  ),
  variation: t(
    "If only 50 million is distributable, the fund receives all 50 under priority and still loses 10. Smaller investors receive zero and lose 40. A senior claim shifts the order of payment but remains exposed if recoveries fall far enough.",
    "Nếu chỉ có 50 triệu chia, quỹ nhận cả 50 theo ưu tiên nhưng vẫn mất 10 triệu. Nhà đầu tư nhỏ không nhận được gì và mất 40. Quyền ưu tiên đổi thứ tự trả; thu hồi xuống đủ thấp thì bên ưu tiên vẫn chịu lỗ.",
  ),
  practice: [
    t(
      "Gross recovery becomes 90 and costs rise to 8, in million VND. Compute payments under both rules. Verify that aggregate losses agree.",
      "Thu hồi gộp lên 90 và chi phí lên 8, đơn vị triệu đồng. Tính tiền hai bên nhận dưới mỗi quy tắc. Kiểm tra tổng tổn thất có bằng nhau không.",
    ),
    t(
      "Net cash is 82. Priority splits it 60 and 22, while pro rata splits it 49.2 and 32.8. Total principal loss is 18 under both rules.",
      "Tiền ròng là 82 triệu. Ưu tiên chia 60 và 22; theo tỷ lệ chia 49,2 và 32,8. Tổng mất gốc đều là 18 triệu.",
    ),
  ],
  check: [
    t(
      "What does changing the distribution rule leave unchanged when net recovery is fixed?",
      "Khi tiền thu hồi ròng cố định, đổi cách chia không làm đổi đại lượng nào?",
    ),
    t(
      "Total cash distributed across both claimants.",
      "Tổng tiền chia cho cả hai bên.",
    ),
    t(
      "The individual payment to each claimant.",
      "Số tiền riêng từng bên nhận.",
    ),
    t(
      "The party whose loss rises when recovery falls.",
      "Bên bị tăng lỗ khi tiền thu hồi giảm.",
    ),
  ],
  minutes: 38,
});
