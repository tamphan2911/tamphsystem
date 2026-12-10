import { fintechLesson, t } from "./model";

export const monitoring = [
  fintechLesson({
    key: "compare-loan-cohorts-at-the-same-age",
    title: t(
      "Compare repayment cohorts at the same age",
      "So các nhóm khoản vay tại cùng thời điểm kể từ khi giải ngân",
    ),
    concept: t(
      "An origination cohort groups loans granted in the same period. The age of a cohort is time since start, not the calendar date on which you check it. A late-payment rate measured before the first contractual due date is not comparable to one measured after a full repayment cycle. Define the event, eligible denominator, and what a missing observation means before comparing cohorts.",
      "Nhóm giải ngân gồm các khoản vay được cấp trong cùng một kỳ. Tuổi của nhóm là thời gian tính từ lúc bắt đầu, không phải ngày trên lịch khi ta mở báo cáo. Không thể so tỷ lệ trả chậm đo trước hạn trả đầu tiên với tỷ lệ đo sau cả một kỳ trả nợ. Trước khi so, hãy nêu rõ thế nào là trả chậm, khoản nào thuộc mẫu số và dữ liệu thiếu có nghĩa gì.",
    ),
    method: t(
      "For a day-30 comparison, include only cohorts that have reached day 30. Within each, separate loans with known due and repayment evidence from those whose status is unresolved. Report the observed rate and coverage together. For bounds on the full-cohort rate, divide by the original cohort size: put none of the unresolved loans in the numerator for the lower bound and all of them there for the upper bound.",
      "Nếu muốn so tại ngày thứ 30, chỉ dùng những nhóm đã đủ 30 ngày. Trong mỗi nhóm, tách khoản có thông tin về hạn và tình trạng trả khỏi khoản chưa đủ thông tin. Báo cả tỷ lệ trả chậm trong số đã xác định và tỷ lệ có dữ liệu. Khi tính cận cho cả nhóm, lấy tổng số khoản ban đầu làm mẫu số. Ở cận dưới, không cộng khoản chưa rõ nào vào số khoản chậm; ở cận trên, cộng toàn bộ.",
    ),
    worked: t(
      "At day 30, the January cohort has 20 known statuses out of 20 with four late, so the observed and full rates are both 20%. February currently has 18 known statuses and two late, but the cohort is only 16 days old. The 2/18 figure is not a comparable day-30 result. Wait until the common age and reconcile missing outcomes instead of claiming improvement.",
      "Ở ngày thứ 30, nhóm tháng 1 có đủ thông tin cho cả 20 khoản, trong đó 4 khoản trả chậm. Tỷ lệ trong nhóm có dữ liệu cũng là tỷ lệ toàn nhóm: 20%. Nhóm tháng 2 hiện có thông tin về 18 khoản, trong đó 2 khoản chậm, nhưng mới được 16 ngày. Không thể dùng 2/18 để so tại ngày thứ 30. Hãy chờ nhóm đủ tuổi và đối chiếu các khoản chưa rõ trước khi nói kết quả đã tốt lên.",
    ),
    variation: t(
      "Even at the same age, the mix may differ by merchant industry or underwriting policy. Compare within a relevant segment before attributing the difference to the product. If the denominator became smaller after closing accounts, keep the original cohort roster and document the treatment of those accounts.",
      "Ngay cả khi cùng tuổi, cơ cấu ngành của chủ quầy hoặc chính sách thẩm định vẫn có thể khác. So trong nhóm tương đồng trước khi quy chênh lệch cho sản phẩm. Nếu mẫu số giảm vì đã đóng một số tài khoản, hãy giữ danh sách ban đầu và ghi cách xử lý các tài khoản đó.",
    ),
    practice: [
      t(
        "At day 30, a cohort contains 25 loans. Of the 20 with known status, three were late. Report the observed late rate and coverage, then give the lowest and highest possible full-cohort late rate if nothing else is known about the five unresolved loans.",
        "Tại ngày thứ 30, nhóm có 25 khoản vay. Trong 20 khoản đã rõ trạng thái, 3 khoản trả chậm. Tính tỷ lệ chậm trong số đã rõ, tỷ lệ có dữ liệu, rồi nêu tỷ lệ chậm thấp nhất và cao nhất có thể có của cả nhóm nếu chưa biết gì thêm về 5 khoản còn lại.",
      ),
      t(
        "Observed late rate = 3/20 = 15%; coverage = 20/25 = 80%. If none of the unresolved loans were late, the full rate is 3/25 = 12%; if all were late, it is 8/25 = 32%. Use the interval to decide whether better records are needed before drawing a conclusion.",
        "Tỷ lệ chậm trong số đã rõ là 3/20 = 15%; tỷ lệ có dữ liệu là 20/25 = 80%. Nếu không khoản nào trong số chưa rõ trả chậm, tỷ lệ toàn nhóm là 3/25 = 12%; nếu cả 5 khoản đều chậm, tỷ lệ là 8/25 = 32%. Từ khoảng này, quyết định có cần bổ sung dữ liệu trước khi kết luận không.",
      ),
    ],
    check: [
      t(
        "At day 30, one cohort has 6 late loans among 30 known. Another has 5 late among 25 known and five unknown. Can we say their full-cohort rates are equal?",
        "Tại ngày thứ 30, một nhóm có 6 khoản chậm trong 30 khoản đã rõ. Nhóm kia có 5 khoản chậm trong 25 khoản đã rõ và 5 khoản chưa rõ. Có thể kết luận tỷ lệ toàn nhóm bằng nhau không?",
      ),
      t(
        "No. The observed rates match but unknown outcomes can change the full-cohort rate.",
        "Không. Tỷ lệ trong số đã rõ bằng nhau, nhưng các khoản chưa rõ có thể làm tỷ lệ toàn nhóm khác nhau.",
      ),
      t(
        "Yes. Both known groups have a 20% late rate, so both full groups must too.",
        "Có. Hai nhóm đã rõ cùng có tỷ lệ chậm 20% nên toàn nhóm cũng chắc chắn như vậy.",
      ),
      t(
        "Yes. Missing loans are excluded from the original cohort by definition.",
        "Có. Theo định nghĩa, cứ thiếu dữ liệu thì khoản vay không thuộc nhóm ban đầu.",
      ),
    ],
    explanation: t(
      "Both known groups show 20%, but the second includes a separate unknown group in its original roster. The true late rate on that roster depends on those outcomes.",
      "Cả hai nhóm có dữ liệu đều cho 20%, nhưng nhóm thứ hai còn các khoản chưa rõ trong danh sách ban đầu. Tỷ lệ chậm của cả danh sách phụ thuộc vào kết quả của các khoản đó.",
    ),
    minutes: 17,
  }),
];
