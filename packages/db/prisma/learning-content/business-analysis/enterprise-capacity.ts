import { baLesson, chapter, t } from "./model";

export const enterpriseCapacity = [
  baLesson({
    key: "identify-the-process-constraint-before-adding-capacity",
    title: t(
      "Find the step that limits completed work",
      "Tìm khâu giới hạn số hồ sơ xử lý xong",
    ),
    minutes: 29,
    concept: t(
      "Capacity is how much work a step can handle over a stated period under stated conditions. Throughput counts actual completions; it is also limited by arrivals. In a serial workflow with one visit per step, no alternate routes, and comparable work units, the smallest step capacity limits the maximum process throughput. Moving a constraint can create another one downstream.",
      "Công suất là lượng việc một khâu có thể xử lý trong kỳ và trong các điều kiện đã nêu. Lưu lượng hoàn tất là số việc thực sự xong, còn phụ thuộc lượng hồ sơ đến. Với quy trình nối tiếp, mỗi hồ sơ qua mỗi khâu một lần, không có đường khác và đơn vị việc giống nhau, khâu có công suất thấp nhất giới hạn toàn quy trình. Gỡ chỗ nghẽn này có thể làm một khâu phía sau thành chỗ nghẽn mới.",
    ),
    method: t(
      "Convert every step to the same unit and period. Compare effective capacity after breaks or other duties, not theoretical headcount. Use the smallest capacity as an upper bound, then compare it with arrivals and output. Verify the observed queue and rework before adding staff.",
      "Quy đổi mọi khâu về cùng đơn vị và kỳ. So công suất thực tế sau giờ nghỉ hay nhiệm vụ khác, không chỉ nhìn số người. Dùng công suất thấp nhất làm mức trần, rồi so với số hồ sơ đến và số xong. Kiểm hàng chờ và lượng làm lại trước khi đề nghị thêm người.",
    ),
    reading: chapter(
      7,
      "Process measurement",
      t(
        "Use the chapter to distinguish a measure of one task from a measure of the whole service.",
        "Đọc để phân biệt chỉ số một khâu với chỉ số toàn dịch vụ.",
      ),
      [
        52,
        "Measure Solution Performance",
        t(
          "Select one measure that reflects the service objective rather than local activity alone.",
          "Chọn một chỉ số phản ánh mục tiêu dịch vụ, không chỉ số việc ở một khâu.",
        ),
      ],
    ),
    worked: t(
      "Per day, River intake can handle 70 standard claims, review 42, and notice 56. There are 60 standard arrivals. At most 42 can finish a day under these assumptions. Raising intake from 70 to 85 will not help completions and can send more work into review. If review rises to 60, notice at 56 becomes the constraint. Without withdrawal, at least 4 of 60 incoming claims per day remain unfinished in that idealized configuration.",
      "Mỗi ngày River có thể tiếp nhận 70 hồ sơ chuẩn, xét 42 và gửi báo 56. Có 60 hồ sơ chuẩn đến. Theo các giả định này, tối đa xong 42 hồ sơ mỗi ngày. Nâng khâu nhận từ 70 lên 85 không làm tăng số xong, mà có thể đẩy thêm hồ sơ sang chờ xét. Nếu nâng xét lên 60 thì thông báo, với 56, thành chỗ giới hạn. Không có hồ sơ rút thì ngay cả trong điều kiện lý tưởng đó, mỗi ngày vẫn còn ít nhất 4 trong 60 hồ sơ mới chưa xong.",
    ),
    variation: t(
      "Some claims may require two review passes. In that case review capacity is in passes, not claims. Convert the workload to review passes or compare case types separately before using the smallest-capacity rule.",
      "Một số hồ sơ có thể xét hai lượt. Khi đó công suất xét tính theo lượt, không phải theo hồ sơ. Quy lượng việc về lượt xét hoặc so riêng từng loại hồ sơ trước khi áp cách lấy công suất thấp nhất.",
    ),
    practice: [
      t(
        "Over one shift, intake can handle 48, review 36, and notice 44. There are 40 arrivals. Should the owner add intake or review capacity first to increase throughput? State new maximum if review rises to 42.",
        "Trong một ca, nhận được 48, xét 36, gửi báo 44 và có 40 hồ sơ đến. Muốn tăng số xong, nên tăng tiếp nhận hay xét trước? Tính mức xong tối đa nếu xét tăng lên 42.",
      ),
      t(
        "Increase review first. Original upper bound is 36. With review at 42, process capacity is 42, but without opening backlog the 40 arrivals limit actual completions to 40.",
        "Tăng xét trước. Ban đầu tối đa xong 36. Khi xét lên 42, công suất quy trình là 42, nhưng nếu đầu ca không có tồn thì chỉ có 40 hồ sơ mới để hoàn tất.",
      ),
    ],
    check: [
      t(
        "Which change improves completions when review is the only constraint?",
        "Khi xét là khâu duy nhất đang giới hạn, thay đổi nào giúp tăng số xong?",
      ),
      t(
        "Increase effective review capacity and verify the downstream limit.",
        "Tăng công suất xét thực tế rồi kiểm giới hạn ở khâu sau.",
      ),
      t(
        "Add more intake capacity regardless of review.",
        "Tăng công suất tiếp nhận, không cần xem khâu xét.",
      ),
      t(
        "Count arrivals as completions.",
        "Tính hồ sơ đến thành hồ sơ đã xong.",
      ),
    ],
  }),
  baLesson({
    key: "compare-batch-and-continuous-handoff-on-the-same-clock",
    title: t(
      "Measure what batching saves and what it makes users wait for",
      "Đo phần công tiết kiệm và thời gian người dùng phải đợi khi gom lô",
    ),
    minutes: 31,
    concept: t(
      "Batching groups several cases into one transfer, reducing repeated setup or coordination. It also adds a wait for the next dispatch time. Compare staff effort and user elapsed time separately; reporting only one hides the trade-off. Cases requiring urgent handling may need an explicit exception rather than a hidden workaround.",
      "Gom lô là chuyển nhiều hồ sơ cùng lúc để giảm công chuẩn bị hoặc phối hợp lặp lại. Đổi lại, hồ sơ phải chờ tới lần chuyển tiếp theo. So giờ công nhân viên và thời gian hồ sơ phải đợi thành hai số riêng; báo một số sẽ che mất phần đánh đổi. Hồ sơ khẩn có thể cần một đường xử lý ngoại lệ được chốt rõ thay vì lách quy trình.",
    ),
    method: t(
      "Write arrival times and the agreed dispatch schedule. For each record subtract arrival from its assigned dispatch using the same clock. Separately total per-transfer preparation and per-case work. Keep the next processing stage fixed when isolating this handoff.",
      "Ghi giờ hồ sơ đến và lịch bàn giao đã chốt. Với mỗi hồ sơ, lấy giờ bàn giao trừ giờ đến trên cùng đồng hồ. Tính riêng công chuẩn bị mỗi lần chuyển và công theo từng hồ sơ. Giữ nguyên khâu tiếp theo nếu chỉ muốn đo tác động của bàn giao.",
    ),
    worked: t(
      "Four River records are ready at 09:00, 09:20, 09:40 and 09:50. A 10:00 batch adds waits of 60, 40, 20 and 10 minutes: mean 32.5 and maximum 60. Each transfer costs five setup minutes and one minute per record. Separate transfers use 4×5 + 4×1 = 24 staff-minutes. One batch uses 5 + 4×1 = 9. The batch saves 15 staff-minutes but fails a rule that no case may wait more than 45 minutes for dispatch.",
      "Bốn hồ sơ River sẵn lúc 09:00, 09:20, 09:40 và 09:50. Nếu gom chuyển 10:00, lần lượt chờ 60, 40, 20 và 10 phút: trung bình 32,5, dài nhất 60. Mỗi lần chuyển cần năm phút chuẩn bị và mỗi hồ sơ thêm một phút. Chuyển riêng tốn 4×5 + 4×1 = 24 phút công; gom một lô tốn 5 + 4×1 = 9. Tiết kiệm 15 phút công nhưng vi phạm quy tắc không hồ sơ nào chờ chuyển quá 45 phút.",
    ),
    variation: t(
      "A 09:30 dispatch for the first two and a 10:00 dispatch for the rest changes waits to 30, 10, 20 and 10. Maximum is 30, mean 17.5, and setup plus record handling costs 14 staff-minutes. Confirm the second batch does not shift waiting into the next queue before promising an end-to-end gain.",
      "Chuyển hai hồ sơ đầu lúc 09:30 và hai hồ sơ sau lúc 10:00 thì chờ 30, 10, 20 và 10 phút. Dài nhất 30, trung bình 17,5 và tốn 14 phút công. Phải kiểm xem lô thứ hai có chỉ chuyển thời gian chờ sang khâu sau không trước khi hứa tổng thời gian sẽ giảm.",
    ),
    practice: [
      t(
        "Three files arrive at 11:10, 11:25, and 11:55. A noon batch uses 4 setup minutes and 2 per file. Compare maximum wait and effort with immediate separate dispatch; a wait of 50 minutes is allowed.",
        "Ba hồ sơ đến 11:10, 11:25 và 11:55. Gom chuyển 12:00 tốn bốn phút chuẩn bị và hai phút mỗi hồ sơ. So thời gian chờ dài nhất và công với chuyển riêng ngay; cho phép chờ đúng 50 phút.",
      ),
      t(
        "Noon waits are 50, 35, and 5 minutes. Maximum 50 meets the condition. Batch effort is 4 + 3×2 = 10 staff-minutes versus 3×(4+2) = 18. Immediate dispatch has zero scheduled waiting under the exercise assumptions.",
        "Gom 12:00 thì chờ 50, 35 và 5 phút. Dài nhất 50, vừa đạt. Gom tốn 4 + 3×2 = 10 phút công; chuyển riêng tốn 3×(4+2) = 18. Chuyển ngay không có thời gian chờ do lịch theo giả định bài.",
      ),
    ],
    check: [
      t(
        "What should be reported for a new batch schedule?",
        "Nên báo gì khi đề xuất lịch gom lô mới?",
      ),
      t(
        "Both staff effort and the resulting distribution of case waits.",
        "Cả công nhân viên và mức chờ của các hồ sơ.",
      ),
      t(
        "Only the reduction in transfer count.",
        "Chỉ số lần bàn giao đã giảm.",
      ),
      t(
        "Only the average for the quickest cases.",
        "Chỉ số trung bình của những hồ sơ nhanh nhất.",
      ),
    ],
  }),
];
