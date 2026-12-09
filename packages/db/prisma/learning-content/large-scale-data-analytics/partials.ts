import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b } from "./contract";

export const readingPartials = note(
  "combine-counts-not-rates",
  b(
    "Combine partial counts before dividing",
    "Gộp số đếm từ các phân vùng rồi mới chia",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The same hub can appear in many input partitions. Every task can produce a small record per hub with the on-time count and the measured count. The final aggregate adds those counts across partitions with the same key. If tasks send only the local percentages, the final step loses the denominator and cannot recover the right pooled rate.",
          "Cùng một điểm trung chuyển có thể xuất hiện trong nhiều phân vùng đầu vào. Mỗi tác vụ gửi một dòng gọn cho mỗi điểm: số đơn đúng hẹn và số đơn có số đo. Bước tổng hợp cuối cộng các số đếm cùng khóa. Nếu tác vụ chỉ gửi phần trăm của phân vùng, bước cuối mất mẫu số và không thể tính đúng tỷ lệ chung.",
        )[lang],
        method: b(
          "For each input partition, keep the counts together with the hub key. Consolidate across all input partitions by key. Compute a rate only after merging; if there are zero measurements, leave the rate undefined. Before bringing the result to the driver, check the number and size of output rows: one row per hub is small here, one row per shipment is not a bounded summary.",
          "Ở mỗi phân vùng đầu vào, lưu các số đếm cùng mã điểm trung chuyển. Sau đó gộp theo mã trên tất cả phân vùng. Chỉ tính tỷ lệ sau khi gộp; nếu không có số đo, để tỷ lệ ở trạng thái không xác định. Trước khi đưa kết quả về driver, kiểm tra số dòng và kích thước: một dòng mỗi điểm là bảng nhỏ trong ví dụ này, còn một dòng mỗi đơn không phải bảng tổng hợp có giới hạn rõ.",
        )[lang],
        worked: b(
          "For NORTH, partition A sends 1 on-time order out of 1 measured; partition B sends 2 out of 9. The overall rate among measured orders is 3/10, or 30%, not the average of 100% and about 22%. A 30% report should still show the measurement coverage because this calculation did not count any order with missing duration.",
          "Với NORTH, phân vùng A gửi 1 đơn đúng hẹn trên 1 đơn có số đo; phân vùng B gửi 2 trên 9. Tỷ lệ đúng hẹn trong số đơn có số đo là 3/10, tức 30%, không phải trung bình của 100% và khoảng 22%. Báo cáo vẫn phải nêu mức độ có số đo, vì phép tính không tính kết quả giao hàng của các đơn thiếu thời gian.",
        )[lang],
        variationHeading: b(
          "A partition with no observations is not a zero-percent partition",
          "Phân vùng không có số đo không phải phân vùng đúng hẹn 0%",
        ),
        variation: b(
          "A new partition with seven unmeasured NORTH orders contributes 0 to on time, 0 to measured and 7 to total. It does not change 3/10. It does change coverage because the total increases. If you weight rates by all orders instead of measured orders, the unmeasured rows distort the reported performance.",
          "Phân vùng mới có bảy đơn NORTH đều thiếu số đo đóng góp 0 đơn đúng hẹn đã xác nhận, 0 đơn có số đo và 7 đơn vào tổng. Tỷ lệ 3/10 không đổi, nhưng mức độ có số đo giảm vì tổng tăng. Lấy tổng số đơn làm trọng số thay cho số đơn có số đo sẽ làm sai tỷ lệ đúng hẹn của nhóm quan sát được.",
        )[lang],
        practice: [
          b(
            "A report lists 5/5, 1/5 and no measured orders for three partitions. What would you request from the tasks before reporting on-time performance and measurement coverage?",
            "Báo cáo có ba phân vùng: 5/5, 1/5 và không có đơn nào đo được. Bạn cần yêu cầu mỗi tác vụ trả những số nào để báo cáo cả tỷ lệ đúng hẹn và mức độ có số đo?",
          ),
          b(
            "Ask for on time, measured and total per key. The measured rate is 6/10, but coverage also needs the total across all partitions.",
            "Yêu cầu số đúng hẹn, số có số đo và tổng số đơn theo từng mã. Tỷ lệ đúng hẹn trong nhóm có số đo là 6/10, còn mức độ có số đo phải có tổng số đơn của cả ba phân vùng.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Which partial result is sufficient for the pooled on-time rate and measurement coverage?",
    "Dữ liệu tạm nào đủ để tính cả tỷ lệ đúng hẹn và mức độ có số đo khi gộp?",
  ),
  [
    b(
      "A rounded on-time percentage per hub",
      "Phần trăm đúng hẹn đã làm tròn theo từng điểm",
    ),
    b(
      "The latest shipment ID in each partition",
      "Mã vận đơn mới nhất của từng phân vùng",
    ),
    b(
      "On time, measured and total counts for each hub",
      "Số đúng hẹn, số có số đo và tổng số đơn theo từng điểm",
    ),
  ],
  { correct: 2, minutes: 21 },
);

const cases = [
  {
    rows: ["N,1,1,1", "S,0,0,2", "N,2,9,9"],
    expectedOutput: "N:3/10,10/10\nS:NA,0/2",
  },
  {
    rows: ["WEST,0,4,4", "EAST,0,0,3", "EAST,5,5,5"],
    expectedOutput: "EAST:5/5,5/8\nWEST:0/4,4/4",
  },
  {
    rows: ["B,7,8,10", "A,3,6,10", "B,0,0,2", "B,1,4,5", "A,0,3,3"],
    expectedOutput: "A:3/9,9/13\nB:8/12,12/17",
  },
  {
    rows: ["H7,2,2,5", "H7,0,1,1", "H7,3,4,4", "H1,0,0,1"],
    expectedOutput: "H1:NA,0/1\nH7:5/7,7/10",
  },
  { rows: [], expectedOutput: "NO PARTIALS" },
] as const;

export const partialsCoding = {
  key: "code-merge-partition-counts",
  type: "EXERCISE_CODING" as const,
  title: "Merge summaries from separate partitions",
  titleVi: "Gộp bảng đếm từ nhiều phân vùng",
  estimatedMinutes: 28,
  codingLanguage: "python" as const,
  content: `## Task

Read CSV from standard input. Each line is one hub's partial summary from an input partition: hub, on-time count, measured count and total shipment count. The same hub can occur in any number of lines. The counts are already validated and each line has a positive total.

1. Add the three counts independently by hub.
2. Output the hubs in alphabetical order. Print \`HUB:on_time/measured,measured/total\`. Print the raw counts, not rounded percentages or reduced fractions. For example, two partials for EAST of 1/2 on time with 2/3 coverage and 3/8 on time with 8/8 coverage produce \`EAST:4/10,10/11\`.
3. If a hub has no measurements, use \`NA\` for its first fraction. If the input contains only the header, print \`NO PARTIALS\`.

Treat the rows as partial totals, not as individual shipments. Do not open the earlier CSV file.`,
  contentVi: `## Bài cần làm

Đọc CSV từ đầu vào chuẩn. Mỗi dòng là kết quả đếm của một điểm trung chuyển trong một phân vùng: mã điểm, số đơn đúng hẹn, số đơn có số đo và tổng số đơn. Một điểm có thể xuất hiện trên nhiều dòng. Các số đếm đã được kiểm tra và tổng số đơn trên mỗi dòng lớn hơn 0.

1. Cộng riêng từng số đếm theo mã điểm trung chuyển.
2. In các mã theo thứ tự chữ cái. Dùng dạng \`HUB:on_time/measured,measured/total\`. In số đếm gốc, không đổi sang phần trăm hoặc rút gọn phân số. Ví dụ, EAST có hai dòng: một dòng đúng hẹn 1/2 và có số đo 2/3; dòng kia đúng hẹn 3/8 và có số đo 8/8. Kết quả là \`EAST:4/10,10/11\`.
3. Nếu một điểm không có số đo, in \`NA\` thay phân số thứ nhất. Nếu đầu vào chỉ có tiêu đề cột, in \`NO PARTIALS\`.

Mỗi dòng là kết quả đếm của một nhóm, không phải một vận đơn. Không cần mở tệp CSV của bài trước.`,
  initialCode: `import csv
import sys

partials = csv.DictReader(sys.stdin)
# Merge on_time, measured and total by hub.`,
  completionTests: cases.map(({ rows, expectedOutput }) => ({
    input: ["hub,on_time,measured,total", ...rows].join("\n") + "\n",
    expectedOutput,
  })),
};
