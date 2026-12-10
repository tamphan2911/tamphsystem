import { crowdLesson, t } from "./model";

export const volumeSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_3";

export const readingOutcomesMetrics = crowdLesson({
  key: "separate-market-volume-from-campaign-outcomes",
  title: t(
    "More money moved. Did more projects succeed?",
    "Tiền huy động tăng, nhưng chiến dịch có dễ đạt mục tiêu hơn không?",
  ),
  concept: t(
    "Funding volume measures the size of money flows, not how likely a project is to reach its goal or deliver. The denominator depends on the question. Use all eligible launches for reach, and only campaigns with a delivery deadline that has passed for on-time delivery. Keep outcomes that cannot be verified separate from observed failures.",
    "Số tiền huy động cho biết quy mô dòng tiền, không cho biết một chiến dịch dễ đạt mục tiêu hay giao hàng đến đâu. Mẫu số tùy câu hỏi: dùng tất cả chiến dịch đủ điều kiện đã mở để xem tỷ lệ đạt mục tiêu, còn khi xét giao đúng hạn chỉ dùng nhóm đã đến hạn. Tách kết quả chưa xác minh được khỏi những trường hợp biết chắc không đạt.",
  ),
  method: t(
    "Foundry compares two quarters of fictional all-or-nothing campaigns. Include eligible launches whose funding window has closed. Count a campaign as funded only if settled pledges reached the announced goal at close. Amounts are millions of VND collected at that same stage; they are before payout fees. Both cohorts are observed long enough to check their original delivery deadlines.",
    "Foundry so hai quý của các chiến dịch giả định áp dụng quy tắc chỉ nhận tiền khi đủ mục tiêu. Chỉ tính chiến dịch đủ điều kiện đã hết hạn gọi vốn. Một chiến dịch đạt khi tiền góp đã thanh toán đủ mục tiêu công bố vào lúc đóng. Số tiền là triệu đồng đã thu ở chính giai đoạn đó, trước phí chuyển tiền. Theo dõi cả hai nhóm đủ lâu để kiểm tra hạn giao ban đầu.",
  ),
  worked: t(
    "| Quarter | Eligible closed | Funded | Million VND collected by funded campaigns | Verified delivered by deadline |\n| --- | ---: | ---: | ---: | ---: |\n| Q1 | 40 | 24 | 480 | 18 |\n| Q2 | 60 | 30 | 750 | 21 |\n\nCollected volume rose (750 - 480) / 480 = 56.25%. Funded count also rose, from 24 to 30. But funding success fell from 24 / 40 = 60% to 30 / 60 = 50%, a drop of 10 percentage points. Average receipts per funded project rose from 20 to 25 million. Both a larger funded count and a larger amount per funded project can explain higher total volume. Verified on-time delivery among funded campaigns fell from 18 / 24 = 75% to 21 / 30 = 70%. The share of eligible launches that both funded and delivered on time fell from 18 / 40 = 45% to 21 / 60 = 35%. The two delivery rates answer different questions; neither one proves a particular policy caused the change.",
    "| Quý | Số chiến dịch đủ điều kiện đã đóng | Đạt mục tiêu | Tiền thu từ chiến dịch đạt mục tiêu (triệu đồng) | Xác minh giao đúng hạn |\n| --- | ---: | ---: | ---: | ---: |\n| Quý 1 | 40 | 24 | 480 | 18 |\n| Quý 2 | 60 | 30 | 750 | 21 |\n\nTiền thu tăng (750 - 480) / 480 = 56,25%. Số chiến dịch đạt mục tiêu cũng tăng từ 24 lên 30. Nhưng tỷ lệ đạt giảm từ 24 / 40 = 60% xuống 30 / 60 = 50%, tức giảm 10 điểm phần trăm. Bình quân tiền thu trên mỗi chiến dịch đạt mục tiêu tăng từ 20 lên 25 triệu. Tổng tiền tăng đi cùng hai thay đổi: số chiến dịch đạt tăng và mỗi chiến dịch đạt thu được nhiều hơn. Tỷ lệ xác minh giao đúng hạn trong nhóm đã huy động đủ giảm từ 18 / 24 = 75% xuống 21 / 30 = 70%. Nếu hỏi trong tất cả chiến dịch đủ điều kiện, có bao nhiêu vừa đạt mục tiêu vừa giao đúng hạn, tỷ lệ giảm từ 18 / 40 = 45% xuống 21 / 60 = 35%. Hai tỷ lệ trả lời hai câu hỏi khác nhau; chưa tỷ lệ nào chứng minh một chính sách cụ thể gây ra thay đổi.",
  ),
  variationTitle: t(
    "What if four deadlines have not arrived?",
    "Nếu còn bốn chiến dịch chưa đến hạn giao thì sao?",
  ),
  variation: t(
    "Suppose instead that four of Q2's 30 funded campaigns are not yet due, none of those four is in the numerator, and all 26 due campaigns have verifiable outcomes. Verified on-time delivery among due funded campaigns is now 21 / 26, about 80.8%. Do not compare that figure to a complete cohort without noting the different observation point. Describe the pending four separately and publish a common follow-up horizon for later comparisons.",
    "Giả sử trong 30 chiến dịch đạt mục tiêu ở quý 2 có bốn chiến dịch chưa đến hạn giao, không chiến dịch nào trong bốn được tính ở tử số, và cả 26 chiến dịch đã đến hạn đều có kết quả xác minh được. Tỷ lệ giao đúng hạn trong nhóm đã đến hạn là 21 / 26, khoảng 80,8%. Không so thẳng tỷ lệ đó với một nhóm đã theo dõi xong mà bỏ qua khác biệt về thời điểm. Báo riêng bốn trường hợp đang chờ và dùng cùng mốc theo dõi cho lần so sau.",
  ),
  practice: [
    t(
      "Q3 has 75 eligible closed launches, 36 funded campaigns, 1,080 million collected by funded campaigns, and 27 confirmed on-time deliveries. All funded campaigns have reached their deadlines. Write a report comparing Q3 with Q2 using the original, fully observed Q2. Include volume, funding success, and both delivery denominators.",
      "Quý 3 có 75 chiến dịch đủ điều kiện đã đóng, 36 chiến dịch đạt mục tiêu, nhóm đạt thu 1.080 triệu đồng và 27 chiến dịch được xác minh giao đúng hạn. Tất cả chiến dịch đạt đã đến hạn giao. So quý 3 với quý 2 ở ví dụ gốc đã theo dõi đầy đủ. Báo số tiền thu, tỷ lệ đạt mục tiêu và tỷ lệ giao đúng hạn theo cả hai mẫu số.",
    ),
    t(
      "Volume rose 44% from 750 to 1,080. Funding success fell from 50% to 48%. Verified on-time delivery among funded campaigns rose from 70% to 75%; the funded-and-delivered share of all eligible launches rose from 35% to 36%. Do not claim that either policy performance or an individual project's odds improved solely from these aggregate differences.",
      "Tiền thu tăng 44%, từ 750 lên 1.080 triệu. Tỷ lệ đạt mục tiêu giảm từ 50% xuống 48%. Tỷ lệ giao đúng hạn đã xác minh trong nhóm đạt tăng từ 70% lên 75%; tỷ lệ vừa đạt vừa giao đúng hạn trên mọi chiến dịch đủ điều kiện tăng từ 35% lên 36%. Chỉ từ các số tổng hợp này, không kết luận rằng chính sách hiệu quả hơn hay xác suất thành công của một chiến dịch cụ thể đã tăng.",
    ),
  ],
  check: [
    t(
      "Which denominator answers: among eligible closed launches, what share both funded and delivered on time?",
      "Mẫu số nào trả lời: trong các chiến dịch đủ điều kiện đã đóng, bao nhiêu phần trăm vừa đạt mục tiêu vừa giao đúng hạn?",
    ),
    t(
      "All eligible closed launches in the cohort, with funded campaigns observed through their deadlines.",
      "Tất cả chiến dịch đủ điều kiện đã đóng trong nhóm, với các chiến dịch đạt được theo dõi đến hạn giao.",
    ),
    t(
      "Only projects that reached the funding target.",
      "Chỉ chiến dịch đạt mục tiêu.",
    ),
    t("The value of pledges in VND.", "Giá trị tiền cam kết tính bằng đồng."),
  ],
  further: t(
    "Open [Chapter 3](" +
      volumeSource +
      ") and compare figures 3.1 and 3.2. Write the date, measurement unit, and coverage next to each figure. Explain why a change in historical market volume does not tell you the share of projects that met a funding target.",
    "Mở [Chương 3](" +
      volumeSource +
      ") và so Hình 3.1 với Hình 3.2. Ghi thời gian, đơn vị và phạm vi đo cho từng hình. Giải thích vì sao biến động quy mô thị trường trong quá khứ không cho biết tỷ lệ chiến dịch đạt mục tiêu.",
  ),
  minutes: 37,
});
