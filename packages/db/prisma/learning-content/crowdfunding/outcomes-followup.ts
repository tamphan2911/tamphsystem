import { crowdLesson, t } from "./model";

export const readingOutcomesFollowup = crowdLesson({
  key: "align-delivery-cohorts-by-time-at-risk",
  title: t(
    "Compare campaigns only after the same follow-up",
    "So các chiến dịch sau cùng một thời gian theo dõi",
  ),
  concept: t(
    "A recent campaign may not yet have had time to deliver. A fixed follow-up window answers a different question from delivery by the promised date. Report who was eligible for each comparison and distinguish a verified failure from a case that is not yet observable.",
    "Chiến dịch mới có thể chưa có đủ thời gian giao hàng. Câu hỏi giao trong một khoảng theo dõi cố định khác với giao theo ngày đã hẹn. Ghi rõ chiến dịch nào được tính cho mỗi câu hỏi, và phân biệt ca đã xác nhận không đạt với ca chưa quan sát đủ.",
  ),
  method: t(
    "Foundry follows two batches of funded campaigns. The old batch has 30 campaigns observed for at least 60 days after funding. The recent batch has 40 campaigns, but only 20 have reached 60 days. Once a campaign reaches the 60-day mark its complete delivery history through that day is available. Count delivery by day 60 on the same basis in both batches.",
    "Foundry theo dõi hai nhóm chiến dịch đã huy động đủ. Nhóm cũ có 30 chiến dịch được theo dõi ít nhất 60 ngày kể từ lúc huy động đủ. Nhóm gần đây có 40 nhưng chỉ 20 đã qua mốc 60 ngày. Khi đủ 60 ngày, hồ sơ giao hàng đến mốc đó được ghi đầy đủ. Hai nhóm dùng cùng cách đếm giao trong 60 ngày.",
  ),
  worked: t(
    "| Batch | Funded | Eligible for a 60-day comparison | Verified deliveries by day 60 among eligible |\n| --- | ---: | ---: | ---: |\n| Old | 30 | 30 | 24 |\n| Recent | 40 | 20 | 18 |\n\nThe old batch is at 24 / 30 = 80%. Of eligible recent campaigns, 18 / 20 = 90%, but coverage for that batch is only 20 / 40 = 50%. Reporting 18 / 40 = 45% as its final delivery rate would treat pending observations as failures. The 90% does not establish the full recent cohort's result either: the earliest funded campaigns could differ. Publish both the observed comparison and the coverage.",
    "| Nhóm | Huy động đủ | Đã đủ 60 ngày để so | Xác minh giao trong 60 ngày, trong số đã đủ mốc |\n| --- | ---: | ---: | ---: |\n| Cũ | 30 | 30 | 24 |\n| Gần đây | 40 | 20 | 18 |\n\nNhóm cũ đạt 24 / 30 = 80%. Trong số đã đủ mốc của nhóm gần đây, đạt 18 / 20 = 90%, nhưng độ bao phủ mới 20 / 40 = 50%. Báo 18 / 40 = 45% như tỷ lệ cuối cùng là coi những trường hợp chưa theo dõi đủ là thất bại. Mức 90% cũng chưa đại diện cho cả nhóm gần đây: các chiến dịch huy động đủ sớm có thể khác các chiến dịch về sau. Hãy công bố cả tỷ lệ tính được và độ bao phủ.",
  ),
  variationTitle: t(
    "A new denominator can change the conclusion",
    "Mẫu số đổi có thể làm kết luận thay đổi",
  ),
  variation: t(
    "At the next report all 40 recent campaigns reach 60 days. Only 12 of the remaining 20 delivered within their windows, making 30 / 40 = 75%. That is below 80% in the old batch. The earlier 90% was a valid estimate for the already eligible subset, not the whole cohort. It is not necessary that any delivery record was reversed.",
    "Ở báo cáo sau, cả 40 chiến dịch gần đây đã qua 60 ngày. Trong 20 chiến dịch còn lại, chỉ 12 giao trong khoảng quy định, tổng thành 30 / 40 = 75%, thấp hơn nhóm cũ 80%. Mức 90% trước đó đúng cho nhóm đã đủ thời gian, không phải cả nhóm. Không nhất thiết có bản ghi giao hàng nào bị đảo lại.",
  ),
  practice: [
    t(
      "Another group has 28 funded, 21 already through day 60, and 16 deliveries by day 60 among those 21. State the observed rate, coverage, and what to do with the other seven.",
      "Một nhóm khác có 28 chiến dịch huy động đủ, 21 đã tới ngày 60 và 16 trong 21 giao trong 60 ngày. Nêu tỷ lệ quan sát, độ bao phủ và cách xử lý bảy chiến dịch kia.",
    ),
    t(
      "Observed delivery is 16 / 21, about 76.2%; coverage is 21 / 28 = 75%. Mark seven as pending this observation window, not as failed.",
      "Tỷ lệ giao quan sát được là 16 / 21, khoảng 76,2%; độ bao phủ là 21 / 28 = 75%. Ghi bảy trường hợp chưa đủ thời gian theo dõi, không ghi là thất bại.",
    ),
  ],
  check: [
    t(
      "How should a campaign at day 43 be treated for the fixed 60-day comparison in this example?",
      "Theo cách so cố định 60 ngày trong bài, xử lý chiến dịch đang ở ngày 43 thế nào?",
    ),
    t(
      "Keep it outside the completed-window denominator and report it as pending.",
      "Không tính vào mẫu số đã đủ thời gian, báo riêng là đang chờ.",
    ),
    t("Count it as definitely late.", "Tính chắc chắn giao trễ."),
    t(
      "Add it to the eligible group only if it improves the rate.",
      "Chỉ thêm vào nhóm đủ mốc nếu làm tỷ lệ đẹp hơn.",
    ),
  ],
  minutes: 35,
});
