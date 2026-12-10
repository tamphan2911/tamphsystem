import { fintechLesson, fintechPractice, t } from "./model";

export const providerWorkshop = fintechLesson({
  key: "choose-a-provider-with-independent-recovery-and-authorized-access",
  title: t(
    "Workshop: Choose a primary vendor and a usable backup",
    "Thực hành: Chọn nhà cung cấp chính và nguồn dự phòng dùng được",
  ),
  concept: t(
    "A provider decision has several distinct questions: what service costs, whether it has the capacity to deliver, whether it remains usable during a shared failure, and whether records may be used for the task. A hard gate is a requirement that cannot be traded for a lower price. A candidate passing a laboratory test is not necessarily authorized for live work.",
    "Chọn nhà cung cấp phải trả lời riêng: dịch vụ tốn bao nhiêu, đủ khả năng xử lý không, dùng được khi nguồn chung lỗi không, và có được dùng hồ sơ cho việc đó không. Điều kiện bắt buộc không thể đánh đổi lấy giá rẻ. Bên đạt diễn tập chưa chắc được phép xử lý dữ liệu thật.",
  ),
  method: t(
    "Agree on workload and minimum outputs before comparing quotes. Check hard gates separately using the same tested scope. A fallback must use an independent source, meet time and record-history limits, and handle the volume to be moved. Only then compare cost and scope. Treat pending permission as a blocker for live records and show what can be tested synthetically.",
    "Thống nhất khối lượng và kết quả tối thiểu trước khi so báo giá. Kiểm riêng điều kiện bắt buộc trong cùng phạm vi đã thử. Dự phòng phải có nguồn độc lập, đạt giới hạn thời gian và lịch sử dữ liệu, đủ sức nhận lượng cần chuyển. Sau đó mới so chi phí và phạm vi. Chưa được duyệt thì không dùng hồ sơ thật; chỉ rõ vẫn thử được gì bằng bản giả.",
  ),
  worked: t(
    "A team compares a backup with a 35-minute recovery, five missing minutes of history and 90 verified batches per month. Its rules allow 45 minutes to recover, ten minutes of lost history, and require 100 batches. It passes both timing checks but fails capacity. If it also shares the primary source, solving capacity alone still will not help when that source fails.",
    "Nhóm xem nhà cung cấp dự phòng khôi phục trong 35 phút, thiếu năm phút lịch sử và đã thử xử lý được 90 lô/tháng. Quy tắc cho 45 phút khôi phục, tối đa mười phút thiếu lịch sử, và yêu cầu 100 lô. Hai ngưỡng thời gian đạt nhưng công suất không đủ. Nếu còn dùng chung nguồn với bên chính, chỉ nâng công suất vẫn không giúp khi nguồn đó lỗi.",
  ),
  variation: t(
    "A limited pilot can explicitly guarantee less than a full rollout, but cannot silently drop unfinished work. If the expected volume grows beyond an approved fallback's tested capacity, model a larger test or reduce the promised service scope before committing.",
    "Đợt thử giới hạn có thể cam kết ít hơn khi triển khai đầy đủ, nhưng không được lờ phần việc bỏ dở. Nếu dự kiến lượng vượt công suất dự phòng đã thử, hãy tổ chức phép thử lớn hơn hoặc thu hẹp phần cam kết trước khi ký.",
  ),
  practice: [
    t(
      `Open [the vendor comparison sheet](${fintechPractice}/provider-selection.csv). The monthly fee is base plus price per batch. Compute it at 60, 100, and 150 batches for each vendor, but mark volumes beyond verified capacity as price only, not deliverable service. For a 100-batch pilot choose a primary that has live-record approval, takes no more than 45 minutes to reach accepted output, leaves at most 10 minutes of missing history, and can handle the volume. The two timing measures and verified capacity refer to the same tested configuration. Next, assume that primary's upstream source is unavailable and that the backup has to take all 100 batches. Identify the best candidate for a synthetic rehearsal and why there is or is not a live fallback today. Recheck the recommendation at 150 batches. Write a short decision note naming the first approval or evidence you would request.`,
      `Mở [bảng so sánh nhà cung cấp](${fintechPractice}/provider-selection.csv). Phí tháng bằng phí cố định cộng tiền tính theo số lô. Tính cho 60, 100 và 150 lô ở từng bên. Nếu vượt công suất đã thử, đánh dấu đó chỉ là số tính theo giá, chưa xác nhận xử lý được. Với đợt 100 lô, chọn bên chính được phép dùng hồ sơ thật, tạo kết quả đạt yêu cầu trong 45 phút, thiếu lịch sử không quá 10 phút và đủ công suất. Hai chỉ số thời gian và công suất đều thuộc cùng cấu hình đã thử. Tiếp theo giả sử mất nguồn phía sau bên chính và bên dự phòng phải nhận cả 100 lô. Chọn ứng viên tốt nhất để diễn tập bằng hồ sơ giả, nói vì sao hiện có hoặc chưa có dự phòng dùng dữ liệu thật. Kiểm lại khi tăng lên 150 lô. Viết ghi chú quyết định, nêu phê duyệt hoặc bằng chứng cần xin đầu tiên.`,
    ),
    t(
      "At 60/100/150 batches, in million VND: A 1.92/2.40/3.00, B 2.10/3.50/5.25, C 2.88/3.60/4.50, D 1.76/2.40/3.20. At 100, both A and B pass their own time, history, authority and capacity checks; choose A on cost. B cannot cover loss of source X. C has independent source Y, passes both time limits (43 and 9 minutes) and verified capacity of 110, but lacks live-record approval. D is independent and approved but takes 55 minutes and misses 12 minutes of history, failing both limits. Rehearse C with synthetic records and seek approval for the specified live scope; no live fallback meets all gates today. At 150 only A has enough verified capacity for the full workload. C is 40 batches short, so approval alone would not make it a usable full-volume backup. Do not promise the expansion until there is evidence for an independent, adequate route.",
      "Ở 60/100/150 lô, tính bằng triệu đồng: A 1,92/2,40/3,00; B 2,10/3,50/5,25; C 2,88/3,60/4,50; D 1,76/2,40/3,20. Ở 100 lô, cả A và B đều đạt thời gian, lịch sử, quyền và công suất khi xét riêng; chọn A vì rẻ hơn. B không thay được nếu mất nguồn X. C có nguồn Y độc lập, đạt hai ngưỡng thời gian (43 và 9 phút), công suất đã thử 110 lô, nhưng chưa được phép dùng hồ sơ thật. D độc lập và đã được duyệt, nhưng khôi phục mất 55 phút, thiếu 12 phút lịch sử, trượt cả hai. Diễn tập C bằng hồ sơ giả và xin duyệt đúng phạm vi dùng thật; hiện chưa có dự phòng dùng thật đáp ứng mọi điều kiện. Ở 150 lô, chỉ A đủ công suất đã thử cho cả lượng. C còn thiếu 40 lô, nên có phê duyệt vẫn chưa đủ làm dự phòng toàn bộ. Chưa cam kết mở rộng nếu chưa chứng minh đường độc lập làm được đủ việc.",
    ),
  ],
  check: [
    t(
      "A replacement passes a 100-batch synthetic drill with an independent source and meets both recovery limits, but no approval covers live records. What should the team record?",
      "Bên thay thế đạt diễn tập 100 lô giả từ nguồn độc lập và đạt hai giới hạn khôi phục, nhưng chưa có duyệt dùng hồ sơ thật. Nên ghi gì?",
    ),
    t(
      "A working synthetic candidate; live use remains blocked pending specific approval.",
      "Ứng viên đã chạy được với hồ sơ giả; vẫn chưa được dùng hồ sơ thật cho tới khi có duyệt đúng phạm vi.",
    ),
    t(
      "A fully authorized live fallback because it has independent infrastructure.",
      "Dự phòng dùng thật đã được duyệt vì có hạ tầng độc lập.",
    ),
    t(
      "Live approval is unnecessary if the team previously signed with another vendor.",
      "Không cần duyệt dùng thật nếu nhóm đã ký với một bên khác.",
    ),
  ],
  explanation: t(
    "Technical evidence and authorization answer different questions. Record both before naming a provider as a usable live fallback.",
    "Bằng chứng kỹ thuật và quyền sử dụng trả lời hai câu hỏi khác nhau. Ghi đủ cả hai trước khi coi một bên là dự phòng dùng thật được.",
  ),
  minutes: 36,
  workshop: true,
});
