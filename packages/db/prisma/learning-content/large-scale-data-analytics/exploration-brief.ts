import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b } from "./contract";

export const readingExplorationBrief = note(
  "write-an-exploratory-alert-decision-brief",
  b(
    "Write a decision brief that says what would change the decision",
    "Viết bản đề xuất nêu rõ bằng chứng nào sẽ làm đổi quyết định",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A decision brief is not a list of numbers. It connects a specific action with evidence and limits, identifies who owns the next check, and names a finding that could change the recommendation. This short worked brief is different from the final capstone: it reviews whether to expand a monitoring rule, not whether delivery performance changed.",
          "Bản đề xuất không chỉ là danh sách số liệu. Nó gắn một hành động cụ thể với bằng chứng và giới hạn, nêu ai phụ trách bước kiểm tra tiếp theo và kết quả nào có thể làm đổi đề xuất. Bản mẫu ngắn này khác bài cuối khóa: câu hỏi là có mở rộng quy tắc cảnh báo không, chứ không phải hiệu quả giao hàng có thay đổi không.",
        )[lang],
        method: b(
          "Start with the proposed action and scope. Label the unit, denominators, evaluation period, and the rule that was fixed before evaluation. Separate review demand from adjudicated performance, name one reasonable alternative explanation, and specify a next check with an owner. An exploratory recommendation can be reversible even when evidence is insufficient for a broad rollout.",
          "Mở đầu bằng hành động đề xuất và phạm vi áp dụng. Ghi đơn vị, mẫu số, giai đoạn đánh giá và quy tắc đã chốt trước. Tách khối lượng kiểm tra khỏi kết quả trên các ca đã xác minh. Nêu một cách giải thích khác hợp lý và một bước kiểm tra tiếp theo có người chịu trách nhiệm. Khi chưa đủ bằng chứng để triển khai rộng, có thể đề xuất hành động thăm dò mà sau đó dễ thay đổi.",
        )[lang],
        worked: [
          b(
            "The following standalone case uses twelve hub-weeks (three sites over four weeks). The already frozen rule alerts at 20% incomplete scans, provided a hub-week contains at least 20 shipments. Rollout requires coverage ≥ 4/5, recall and precision ≥ 2/3, and no week with more than two new reviews across the sites.",
            "Tình huống độc lập dưới đây có mười hai dòng điểm-tuần (ba điểm trong bốn tuần). Quy tắc đã chốt báo khi ít nhất 20% đơn thiếu cặp quét, với điều kiện điểm-tuần có ít nhất 20 đơn. Muốn mở rộng cần độ bao phủ ≥ 4/5, tỷ lệ phát hiện và tỷ lệ cảnh báo đúng đều ≥ 2/3, và không tuần nào quá hai lượt kiểm tra mới tính chung các điểm.",
          )[lang],
          b(
            "| Evidence | Observed | Meaning |\n| --- | ---: | --- |\n| Eligibility | 10/12 hub-weeks | Two low-volume weeks were not scored. |\n| Recall | 3/4 adjudicated eligible incidents | One scored incident was missed; the sample is small. |\n| Precision | 3/5 adjudicated alerts | Below 2/3; one more alert awaits a label. |\n| Review demand | Weekly counts 3, 2, 0, 1 | Over capacity by one review in the first week. |",
            "| Bằng chứng | Kết quả | Ý nghĩa |\n| --- | ---: | --- |\n| Đủ điều kiện | 10/12 điểm-tuần | Hai tuần ít đơn không được chấm. |\n| Tỷ lệ phát hiện | 3/4 sự cố đủ điều kiện đã xác minh | Bỏ sót một sự cố đã chấm; mẫu còn nhỏ. |\n| Tỷ lệ cảnh báo đúng | 3/5 cảnh báo đã xác minh | Thấp hơn 2/3; còn một cảnh báo đang chờ nhãn. |\n| Khối lượng kiểm tra | Theo tuần: 3, 2, 0, 1 | Tuần đầu vượt công suất một lượt. |",
          )[lang],
          b(
            "Recommended brief: Keep the pilot; do not expand to more hubs yet. The shared review desk exceeded capacity once and precision did not meet the agreed floor. Ask the evidence reviewer to resolve the pending alert and sample low-support and non-alert weeks using independent incident logs. Ask the desk lead to log review time and whether the excess case carried into the next week. A fake spike caused by a delayed export could explain some alerts without a delivery problem. Reconsider when a later independent check meets all gates with adequate evidence; if the rule changes, start a fresh evaluation.",
            "Bản đề xuất mẫu: Giữ thí điểm, chưa mở thêm điểm. Nhóm kiểm tra chung đã có một tuần quá tải, còn tỷ lệ cảnh báo đúng chưa đạt mức đã thống nhất. Đề nghị người xác minh xử lý cảnh báo còn chờ và lấy mẫu ở cả tuần ít đơn lẫn tuần không báo, dùng sổ sự cố độc lập. Đề nghị trưởng nhóm ghi thời gian xử lý và xem ca vượt công suất có dồn sang tuần sau không. Tệp xuất đến trễ có thể làm tín hiệu tăng dù không có vấn đề giao hàng. Xem lại khi một đợt độc lập sau đạt mọi điều kiện và có đủ bằng chứng; nếu đổi quy tắc thì đánh giá lại từ đầu.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Declare the condition that would let you change course",
          "Nêu điều kiện để đổi hướng",
        ),
        variation: b(
          "A newly confirmed incident can improve precision on paper without reducing the number of reviews already triggered. The peak constraint is a different reason to hold. An alternative such as adding reviewer capacity addresses workload but not false alarms, selective adjudication or small incident counts. Do not let any single number stand in for all those constraints.",
          "Xác nhận thêm một sự cố có thể cải thiện tỷ lệ cảnh báo đúng trên báo cáo nhưng không giảm số lượt kiểm tra đã phát sinh. Công suất tuần cao điểm là một lý do riêng để giữ trạng thái chờ. Phương án tăng người có thể xử lý khối lượng việc, nhưng không tự giảm cảnh báo nhầm, sửa việc xác minh có chọn lọc hay làm tăng số sự cố trong mẫu. Không dùng một con số để thay cho mọi điều kiện.",
        )[lang],
        practice: [
          b(
            "Draft three sentences for the reviewer after the pending alert is confirmed as an incident and next month's capacity is raised to three. State the new evidence, distinguish historical workload from future capacity, and say what must still be checked.",
            "Viết ba câu cho người duyệt sau khi cảnh báo chờ được xác nhận là sự cố và công suất tháng tới tăng lên ba. Nêu bằng chứng mới, phân biệt việc đã phát sinh với công suất tương lai và nói rõ còn phải kiểm tra gì.",
          ),
          b(
            "Updated labels give precision 4/6 and recall 4/5, but do not change the historical week-one demand of three. The future plan has more capacity; do not claim it has already been tested. Retain the pilot until independent weeks with the new staffing and adequate adjudication support reconsideration.",
            "Nhãn cập nhật cho tỷ lệ cảnh báo đúng 4/6 và tỷ lệ phát hiện 4/5, nhưng không đổi ba lượt kiểm tra phát sinh tuần đầu. Kế hoạch tới có thêm công suất, chưa thể nói đã kiểm chứng. Giữ thí điểm cho tới khi có các tuần độc lập với cách bố trí mới và đủ xác minh để xem xét lại.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "What is missing from the statement 'three of four incidents were detected, so expand'?",
    "Câu ‘phát hiện ba trong bốn sự cố nên mở rộng’ còn thiếu gì?",
  ),
  [
    b(
      "The other gates, adjudication limits, peak review demand and evidence needed for reconsideration.",
      "Các điều kiện khác, giới hạn xác minh, việc phát sinh trong tuần cao điểm và bằng chứng cần có để xem xét lại.",
    ),
    b(
      "A stronger claim that the alert improved actual delivery speed.",
      "Một khẳng định mạnh hơn rằng cảnh báo đã giúp giao hàng nhanh hơn.",
    ),
    b(
      "A redefinition of incident as any alert.",
      "Định nghĩa lại mọi cảnh báo đều là sự cố.",
    ),
  ],
  { correct: 0, minutes: 30 },
);
