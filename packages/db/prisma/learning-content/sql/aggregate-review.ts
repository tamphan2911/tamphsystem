import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlAggregateUnit } from "./aggregate-unit";

const scenarios = [
  item(
    "A refund table lists store and payment method. The report needs one row per store and method, but it currently groups by payment method alone.|Bảng hoàn tiền có cột cửa hàng và phương thức thanh toán. Báo cáo cần một dòng cho mỗi cặp cửa hàng và phương thức, nhưng đang gộp riêng theo phương thức.",
    "Different stores can be combined in the same row.|Dữ liệu từ nhiều cửa hàng có thể bị gộp chung vào một dòng.",
    "Group the refund table by both store and payment method.|Gộp bảng hoàn tiền theo cả cửa hàng và phương thức thanh toán.",
    "Selecting the store name would automatically create a separate group for it.|Chỉ cần đưa tên cửa hàng vào SELECT thì từng cửa hàng tự thành một nhóm riêng.",
    "Sort by store after grouping to recover each store's refund total.|Sắp xếp theo cửa hàng sau khi gộp để lấy lại tổng tiền của từng cửa hàng.",
  ),
  item(
    "An invoice report sums all statuses. Only issued invoices should contribute to the totals.|Báo cáo đang cộng hóa đơn ở mọi trạng thái. Chỉ hóa đơn đã phát hành mới được tính vào tổng.",
    "A draft invoice can increase a displayed total even when the group itself belongs in the report.|Hóa đơn nháp có thể làm tăng tổng ngay cả khi nhóm đó đúng là phải xuất hiện trong báo cáo.",
    "Filter the input invoices to issued status before grouping them.|Lọc lấy hóa đơn đã phát hành trước khi gộp nhóm.",
    "ORDER BY status prevents earlier statuses from contributing to the sum.|ORDER BY status ngăn các trạng thái đứng trước đóng góp vào tổng.",
    "Keep draft values in SUM and filter only on whether the total is positive.|Giữ số tiền của hóa đơn nháp trong SUM, rồi chỉ lọc theo điều kiện tổng dương.",
  ),
  item(
    "A depot report must keep groups with at least five completed deliveries. Some completed deliveries are missing a duration.|Báo cáo kho phải giữ nhóm có ít nhất năm lượt giao đã hoàn tất. Một số lượt đã hoàn tất nhưng thiếu thời gian giao.",
    "A threshold based on known durations may exclude a depot with enough completed deliveries.|Ngưỡng tính theo số thời gian đã ghi có thể loại kho đã có đủ lượt giao hoàn tất.",
    "After filtering to completed deliveries, use HAVING COUNT(*) >= 5.|Sau khi lọc lượt giao đã hoàn tất, dùng HAVING COUNT(*) >= 5.",
    "A missing duration proves the delivery was not completed.|Thiếu thời gian giao chứng minh lượt giao chưa hoàn tất.",
    "Apply the minimum with HAVING COUNT(duration) >= 5.|Dùng HAVING COUNT(duration) >= 5 để kiểm tra số lượt giao tối thiểu.",
  ),
  item(
    "An expense category has five approved claims, each with a NULL amount.|Một nhóm chi phí có năm đơn đã duyệt, nhưng số tiền của cả năm đều là NULL.",
    "The known subtotal is undefined, even though the claim count is five.|Chưa xác định được tổng phần đã biết, dù có năm đơn đã duyệt.",
    "Keep the sum NULL and disclose the count with recorded amounts.|Giữ tổng là NULL và báo kèm số đơn đã ghi số tiền.",
    "Five claims with NULL amounts prove that nothing was spent.|Năm đơn có số tiền NULL chứng minh chưa phát sinh chi phí.",
    "Display zero expenditure and hide the amount count as redundant.|Báo tổng chi bằng 0 và bỏ số đếm có số tiền vì cho rằng không cần thiết.",
  ),
  item(
    "An analyst uses COUNT(CASE WHEN fee_vnd = 0 THEN 1 ELSE 0 END) to count transactions with a recorded zero fee.|Người phân tích dùng COUNT(CASE WHEN fee_vnd = 0 THEN 1 ELSE 0 END) để đếm giao dịch có phí đã ghi bằng 0.",
    "The expression counts every row, including nonzero and missing fees.|Biểu thức đếm mọi dòng, kể cả dòng có phí khác 0 hoặc chưa ghi phí.",
    "Remove ELSE 0 so a row that does not meet the condition yields NULL inside COUNT.|Bỏ ELSE 0 để dòng không thỏa điều kiện cho giá trị NULL bên trong COUNT.",
    "COUNT skips zero-valued expressions as well as NULL.|COUNT bỏ qua cả giá trị 0 lẫn NULL.",
    "Count the fee column directly to exclude every nonzero fee.|Đếm trực tiếp cột phí để loại mọi khoản phí khác 0.",
  ),
  item(
    "Two distinct approved reimbursements have the same amount. Each should count in spending.|Hai khoản hoàn trả đã duyệt có mã khác nhau nhưng cùng số tiền. Tổng chi phải tính cả hai khoản.",
    "Summing distinct amount values can understate spending.|Cộng các giá trị tiền phân biệt có thể làm tổng chi bị thiếu.",
    "Verify unique reimbursements at the ID level, then sum the amount once per approved row.|Kiểm tra tính duy nhất theo mã hoàn trả, rồi cộng số tiền một lần cho mỗi dòng đã duyệt.",
    "Matching amounts identify duplicate reimbursement records.|Hai số tiền bằng nhau cho biết bản ghi hoàn trả bị trùng.",
    "Use SUM(DISTINCT amount_vnd) to preserve both approved amounts.|Dùng SUM(DISTINCT amount_vnd) để tính đủ cả hai khoản đã duyệt.",
  ),
  item(
    "A branch with 4 of 4 recorded amounts and a branch with 90 of 120 report their own coverage rates. The dashboard needs coverage across all 124 transactions.|Một chi nhánh có 4 trên 4 giao dịch ghi số tiền, chi nhánh khác có 90 trên 120. Bảng theo dõi cần tỷ lệ chung của cả 124 giao dịch.",
    "An unweighted mean of the two branch rates answers a different question.|Trung bình hai tỷ lệ với trọng số bằng nhau trả lời một câu hỏi khác.",
    "Divide the combined recorded count by the combined transaction count.|Chia tổng số giao dịch có số tiền cho tổng số giao dịch của cả hai chi nhánh.",
    "Each branch rate already carries the branch's share of all transactions.|Mỗi tỷ lệ chi nhánh đã bao gồm tỷ trọng của chi nhánh trong tổng số giao dịch.",
    "Average the two rounded branch rates without weighting them by volume.|Lấy trung bình hai tỷ lệ chi nhánh đã làm tròn, không tính đến số giao dịch từng nơi.",
  ),
  item(
    "A report computes whole basis points as (known_count / total_count) * 10000. Both counts are integers, and partial coverage displays as zero.|Báo cáo tính số nguyên điểm cơ bản bằng (known_count / total_count) * 10000. Hai số đếm đều là số nguyên và các tỷ lệ dưới 100% bị hiển thị thành 0.",
    "Integer division discards the fraction before scaling it.|Phép chia nguyên bỏ phần lẻ trước khi kết quả được nhân lên.",
    "Multiply the known count by 10000 before dividing by the total count.|Nhân số dòng có giá trị với 10000 trước khi chia cho tổng số dòng.",
    "Multiplying the result by 10000 recovers a fraction discarded in integer division.|Nhân kết quả với 10000 lấy lại được phần lẻ mà phép chia nguyên đã bỏ.",
    "Keep the same order of operations and round the final integer to more places.|Giữ nguyên thứ tự tính rồi làm tròn kết quả nguyên đến nhiều chữ số hơn.",
  ),
  item(
    "One of seven known settlement amounts rises sharply. It was already the largest before the increase; the other amounts do not change.|Một trong bảy khoản quyết toán đã biết tăng mạnh. Khoản này vốn đã lớn nhất, còn các khoản khác không đổi.",
    "The mean rises, but the middle ordered amount remains the same.|Số trung bình tăng, nhưng giá trị đứng giữa sau khi sắp xếp vẫn giữ nguyên.",
    "Compare median and mean alongside the total to separate a stable middle from the change at the top.|So sánh trung vị, trung bình và tổng để thấy phần giữa giữ nguyên dù khoản lớn nhất tăng.",
    "A stable median proves the known total did not change.|Trung vị không đổi chứng minh tổng các số tiền đã biết không đổi.",
    "Replace the total with the median to measure the change in the money paid out.|Thay tổng bằng trung vị để đo phần thay đổi của tổng tiền đã chi.",
  ),
  item(
    "In a revenue extract, unusually large sales are more likely to have missing amounts. AVG uses only the recorded amounts.|Trong dữ liệu doanh thu, giao dịch có số tiền đặc biệt lớn thường dễ thiếu số tiền hơn. AVG chỉ dùng các giá trị đã ghi.",
    "The average of recorded sales may understate the average for all sales.|Trung bình từ các giao dịch có số tiền có thể thấp hơn trung bình của toàn bộ giao dịch.",
    "Report coverage and investigate which sales are missing amounts before generalizing the average.|Báo tỷ lệ có số tiền và kiểm tra nhóm giao dịch nào bị thiếu trước khi suy rộng số trung bình.",
    "AVG compensates automatically for the missing high-value rows.|AVG tự bù cho những giao dịch lớn bị thiếu số tiền.",
    "Fill in zero for every missing sale and call the resulting mean unbiased.|Điền 0 cho mọi số tiền thiếu rồi coi trung bình mới là không bị lệch.",
  ),
] as const;

const match = pairs([
  [
    "Exclude drafts before any totals are computed.|Loại bản nháp trước khi tính tổng.",
    "WHERE|WHERE",
  ],
  [
    "Suppress groups smaller than the minimum number of eligible records.|Ẩn nhóm không đủ số bản ghi đạt điều kiện.",
    "HAVING on the group count|HAVING trên số dòng của nhóm",
  ],
  [
    "Count amounts that are present, even when the recorded amount is zero.|Đếm số tiền đã ghi, kể cả số 0.",
    "COUNT(amount_vnd)|COUNT(amount_vnd)",
  ],
  [
    "Find the share of eligible payments with known amounts.|Tìm tỷ lệ giao dịch đủ điều kiện có ghi số tiền.",
    "Recorded count divided by eligible count|Số dòng có số tiền chia cho số dòng đủ điều kiện",
  ],
  [
    "Describe the midpoint of the ordered known amounts.|Mô tả vị trí giữa của các số tiền đã biết sau khi sắp xếp.",
    "Continuous median|Trung vị liên tục",
  ],
  [
    "Add all known amounts without treating missing as zero.|Cộng các số tiền đã biết mà không coi số tiền thiếu là 0.",
    "SUM on the nullable amount column|SUM trên cột số tiền có thể là NULL",
  ],
]);
const diagnose = [0, 2, 4, 5, 6, 7].map((index) => {
  const [evidence, , check] = scenarios[index]!;
  return [evidence, check] as const;
});

export const sqlAggregatePool = analyticsPool(sqlAggregateUnit.id, {
  easy: [
    {
      key: "interpret",
      cases: scenarios.map(([evidence, fact, , wrong, wrongCheck]) =>
        one(
          p(
            evidence[0] + " Which conclusion follows?",
            evidence[1] + " Kết luận nào có căn cứ?",
          ),
          fact,
          wrong,
          wrongCheck,
          p(
            "The displayed result alone proves all source amounts are present.",
            "Chỉ riêng kết quả hiển thị đã chứng minh nguồn có đầy đủ số tiền.",
          ),
        ),
      ),
    },
    {
      key: "check",
      cases: scenarios.map(([evidence, , check, wrong, wrongCheck]) =>
        one(
          p(
            evidence[0] + " Which action addresses the reporting requirement?",
            evidence[1] + " Cách xử lý nào phù hợp với yêu cầu báo cáo?",
          ),
          check,
          wrongCheck,
          wrong,
          p(
            "Keep the existing data and query unchanged; rename the displayed column to fix the result.",
            "Giữ nguyên dữ liệu và truy vấn; chỉ đổi tên cột hiển thị để sửa kết quả.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "find-valid-and-invalid-claims",
      cases: scenarios.flatMap(([evidence, fact, check, wrong, wrongCheck]) => [
        both(
          p(
            evidence[0] +
              " Select the sound interpretation and the suitable action.",
            evidence[1] + " Chọn cách hiểu đúng và bước xử lý phù hợp.",
          ),
          fact,
          check,
          wrong,
          wrongCheck,
        ),
        both(
          p(
            evidence[0] + " Select the two claims or actions to reject.",
            evidence[1] + " Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          wrongCheck,
          fact,
          check,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "audit-two-independent-reports",
      cases: scenarios.flatMap(([first, , check, , wrongCheck], index) =>
        scenarios
          .slice(index + 1)
          .map(([second, , otherCheck, , otherWrong]) =>
            both(
              p(
                "Report A: " +
                  first[0] +
                  " Report B: " +
                  second[0] +
                  " Select one suitable action for each report.",
                "Báo cáo A: " +
                  first[1] +
                  " Báo cáo B: " +
                  second[1] +
                  " Chọn một cách xử lý cho mỗi báo cáo.",
              ),
              check,
              otherCheck,
              wrongCheck,
              otherWrong,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose,
});

export const sqlAggregateReview = () =>
  composeAssessment(
    `${sqlAggregateUnit.id}-review`,
    [sqlAggregatePool],
    "SECTION_REVIEW",
  );
