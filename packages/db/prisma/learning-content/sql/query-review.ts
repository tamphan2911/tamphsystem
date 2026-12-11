import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlQueryFoundations } from "./query-foundations";

const cases = [
  item(
    "A posted payment is recorded at exactly 500 in a column measured in thousands of VND. The rule is at least 500,000 VND.|Giao dịch đã ghi sổ có số tiền đúng 500 trong cột tính bằng nghìn đồng. Quy tắc là từ 500.000 đồng trở lên.",
    "The row qualifies: the comparison includes the boundary.|Dòng đủ điều kiện vì phép so lấy cả giá trị đúng ngưỡng.",
    "Use amount_kvnd >= 500 and test a row at exactly 500.|Dùng amount_kvnd >= 500 và thử một dòng có số tiền đúng 500.",
    "The row does not qualify because 500 represents only 500 VND.|Dòng không đủ điều kiện vì 500 chỉ là 500 đồng.",
    "Use amount_kvnd > 500 to enforce the inclusive threshold.|Dùng amount_kvnd > 500 để lấy cả giá trị đúng ngưỡng.",
  ),
  item(
    "A report is meant to preserve one row per payment. Two IDs share the same branch and amount.|Báo cáo cần giữ một dòng cho mỗi giao dịch. Hai mã giao dịch có cùng chi nhánh và số tiền.",
    "The two IDs represent separate payments, even if the selected values look the same.|Hai mã là hai giao dịch riêng dù các cột được chọn trông giống nhau.",
    "Include payment_id and verify that both rows are returned.|Giữ payment_id và kiểm tra cả hai dòng đều xuất hiện.",
    "The branch and amount identify each payment uniquely.|Mã chi nhánh và số tiền xác định duy nhất từng giao dịch.",
    "Add DISTINCT to the branch and amount columns to preserve both payments.|Thêm DISTINCT trên mã chi nhánh và số tiền để giữ cả hai giao dịch.",
  ),
  item(
    "An audit only wants combinations of branch and status that occur, each shown once.|Kiểm tra chỉ cần biết những cặp chi nhánh và trạng thái nào xuất hiện, mỗi cặp hiện một lần.",
    "The required grain is one row per observed pair, not per payment.|Kết quả cần một dòng cho mỗi cặp có mặt, không phải mỗi giao dịch.",
    "Use SELECT DISTINCT branch, status and omit payment_id from that SELECT list.|Dùng SELECT DISTINCT branch, status và không đưa payment_id vào danh sách.",
    "Every underlying payment ID needs a separate line in this report.|Mỗi mã giao dịch gốc phải có một dòng riêng trong báo cáo.",
    "Include payment_id in the DISTINCT list to enforce one row per branch-status pair.|Đưa payment_id vào DISTINCT để bảo đảm mỗi cặp chi nhánh và trạng thái có một dòng.",
  ),
  item(
    "A missing amount is tested with WHERE amount_kvnd <> 0.|Dòng thiếu số tiền được xét bằng WHERE amount_kvnd <> 0.",
    "The comparison is UNKNOWN, so WHERE does not retain the row.|Kết quả phép so chưa xác định nên WHERE không giữ dòng.",
    "Use a separate IS NULL test if missing amounts must be included.|Thêm phép kiểm IS NULL riêng nếu cần lấy các dòng thiếu số tiền.",
    "The row is retained because missing is different from numeric zero.|Dòng được giữ vì giá trị thiếu khác số 0.",
    "Replace the test with amount_kvnd = NULL to select all missing values.|Đổi sang amount_kvnd = NULL để lấy mọi giá trị thiếu.",
  ),
  item(
    "In a filter, A checks for posted status, B for a high amount and C for a missing amount. The code is WHERE A AND B OR C.|Trong điều kiện lọc, A kiểm tra đã ghi sổ, B kiểm tra số tiền cao và C kiểm tra thiếu số tiền. Câu lệnh viết WHERE A AND B OR C.",
    "C can admit a row that is not posted.|Nhánh C có thể cho qua dòng chưa ghi sổ.",
    "Use A AND (B OR C) if both alternatives must be posted.|Dùng A AND (B OR C) nếu cả hai trường hợp đều phải đã ghi sổ.",
    "The current predicate applies A to every retained row.|Điều kiện hiện tại áp dụng A cho mọi dòng được giữ.",
    "Use (A AND B) OR C to force the posted condition on both branches.|Dùng (A AND B) OR C để buộc cả hai nhánh đều đã ghi sổ.",
  ),
  item(
    "In PostgreSQL a query sorts on amount_kvnd DESC. Both known and unknown amounts are present.|Trong PostgreSQL truy vấn xếp theo amount_kvnd DESC. Dữ liệu có cả số tiền đã biết và số tiền thiếu.",
    "By default, unknown amounts appear before known amounts in that descending sort.|Theo mặc định, số tiền thiếu đứng trước số tiền đã biết khi xếp giảm dần.",
    "Use DESC NULLS LAST when known amounts should appear first.|Ghi DESC NULLS LAST khi cần số tiền đã biết đứng trước.",
    "Descending order puts NULL last by default in PostgreSQL.|Trong PostgreSQL, xếp giảm dần mặc định đưa NULL xuống cuối.",
    "Use ASC NULLS LAST to retain descending order among known amounts.|Dùng ASC NULLS LAST để giữ thứ tự giảm dần của số tiền đã biết.",
  ),
  item(
    "Two known amounts tie at the cutoff of ORDER BY amount_kvnd DESC NULLS LAST LIMIT 10.|Hai giao dịch bằng tiền tại vị trí cắt của ORDER BY amount_kvnd DESC NULLS LAST LIMIT 10.",
    "The amount alone does not determine which tied record appears at the cutoff.|Chỉ dựa vào số tiền thì chưa biết giao dịch nào được lấy ở vị trí cắt.",
    "Append payment_id ASC to ORDER BY and test two tied IDs.|Thêm payment_id ASC vào ORDER BY và thử hai mã có cùng số tiền.",
    "PostgreSQL guarantees the smaller ID wins ties automatically.|PostgreSQL tự bảo đảm mã nhỏ hơn đứng trước khi số tiền bằng nhau.",
    "Remove ORDER BY so that LIMIT can reliably use insertion order.|Bỏ ORDER BY để LIMIT chắc chắn lấy theo thứ tự nạp.",
  ),
  item(
    "The intervals are described as disjoint but written BETWEEN 100 AND 200 and BETWEEN 200 AND 300.|Hai nhóm được mô tả không chồng lấn nhưng dùng BETWEEN 100 AND 200 và BETWEEN 200 AND 300.",
    "The value 200 qualifies for both as written.|Theo cách viết này, giá trị 200 thuộc cả hai nhóm.",
    "Use amount >= 100 AND amount < 200 for the first bucket, then start the next at 200.|Dùng amount >= 100 AND amount < 200 cho nhóm đầu và bắt đầu nhóm sau từ 200.",
    "BETWEEN treats both endpoints as exclusive.|BETWEEN loại cả hai đầu mút.",
    "Leave the filters as written and rename the first group to remove the overlap.|Giữ nguyên điều kiện và đổi tên nhóm đầu để hết chồng lấn.",
  ),
  item(
    "The SELECT list calculates amount_kvnd * 1000 AS amount_vnd, and the query needs largest amounts first.|Danh sách SELECT tính amount_kvnd * 1000 AS amount_vnd; kết quả cần số tiền lớn đứng trước.",
    "The alias names a result column measured in VND, not a new stored column.|Bí danh đặt tên cho cột kết quả tính bằng đồng, không tạo cột lưu trong bảng.",
    "ORDER BY amount_vnd DESC can use the output alias in PostgreSQL.|PostgreSQL cho dùng bí danh đầu ra trong ORDER BY amount_vnd DESC.",
    "AS amount_vnd permanently renames the column in the table.|AS amount_vnd đổi tên cột trong bảng vĩnh viễn.",
    "Sort the VND amounts as text so all numbers stay in numeric order.|Xếp các số tiền dạng văn bản để giữ thứ tự giá trị số.",
  ),
  item(
    "A condition must return only reports with a recorded amount strictly below 300,000 VND. Rows can have 0, 300 or NULL in amount_kvnd.|Cần lấy giao dịch có số tiền đã ghi và thấp hơn hẳn 300.000 đồng. Cột amount_kvnd có thể chứa 0, 300 hoặc NULL.",
    "A known zero qualifies; 300 and NULL do not.|Số 0 đã biết đủ điều kiện; 300 và NULL không được lấy.",
    "Use WHERE amount_kvnd < 300; test zero, the boundary, and missing data.|Dùng WHERE amount_kvnd < 300; thử giá trị 0, đúng ngưỡng và dữ liệu thiếu.",
    "Zero is missing, so the predicate should only keep 300.|Số 0 là dữ liệu thiếu nên chỉ nên giữ 300.",
    "Use COALESCE(amount_kvnd, 0) <= 300 to enforce both restrictions.|Dùng COALESCE(amount_kvnd, 0) <= 300 để bảo đảm cả hai yêu cầu.",
  ),
] as const;

const observations = pairs([
  [
    "One transaction should match one output line.|Mỗi giao dịch phải tương ứng một dòng kết quả.",
    "Output grain is payment.|Đơn vị của một dòng kết quả là giao dịch.",
  ],
  [
    "A column uniquely identifies rows and cannot be null.|Một cột xác định duy nhất các dòng và không được NULL.",
    "Primary key|Khóa chính",
  ],
  [
    "Only the listed expressions appear in the output.|Chỉ các biểu thức đã liệt kê xuất hiện trong kết quả.",
    "Projection with SELECT|Chọn cột bằng SELECT",
  ],
  [
    "Only rows whose conditions are TRUE are retained.|Chỉ dòng có điều kiện đúng được giữ.",
    "Filtering with WHERE|Lọc bằng WHERE",
  ],
  [
    "A result should contain each selected tuple once.|Mỗi tổ hợp giá trị đã chọn chỉ nên xuất hiện một lần.",
    "DISTINCT|DISTINCT",
  ],
  [
    "Amounts can tie, including two unknown amounts.|Số tiền có thể bằng nhau, kể cả hai dòng chưa biết số tiền.",
    "A secondary ordering key makes the order reproducible.|Khóa sắp xếp phụ giúp lặp lại cùng thứ tự.",
  ],
]);
const corrections = cases
  .slice(3, 9)
  .map(([situation, , action]) => [situation, action] as const);

export const sqlQueryPool = analyticsPool(sqlQueryFoundations.id, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([context, result, , wrong, wrongAction], i) =>
        one(
          p(
            context[0] + " Which claim is supported?",
            context[1] + " Nhận định nào có căn cứ?",
          ),
          result,
          wrong,
          wrongAction,
          cases[(i + 4) % cases.length]![3],
        ),
      ),
    },
    {
      key: "repair",
      cases: cases.map(([context, , action, wrong, wrongAction], i) =>
        one(
          p(
            context[0] + " What should the analyst do?",
            context[1] + " Nên xử lý thế nào?",
          ),
          action,
          wrongAction,
          wrong,
          cases[(i + 3) % cases.length]![4],
        ),
      ),
    },
  ],
  medium: [
    {
      key: "apply",
      cases: cases.flatMap(([context, result, action, wrong, wrongAction]) => [
        both(
          p(
            context[0] + " Choose the correct interpretation and action.",
            context[1] + " Chọn cách hiểu đúng và cách xử lý phù hợp.",
          ),
          result,
          action,
          wrong,
          wrongAction,
        ),
        both(
          p(
            context[0] + " Choose the two statements to reject.",
            context[1] + " Chọn hai nhận định cần bác bỏ.",
          ),
          wrong,
          wrongAction,
          result,
          action,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "debug-two-independent-queries",
      cases: corrections.flatMap(([first, a], i) =>
        [
          ...corrections.slice(i + 1),
          ...cases
            .slice(0, 2)
            .map(([context, , action]) => [context, action] as const),
        ].map(([second, b]) => {
          const distractors = cases
            .filter(([context]) => context !== first && context !== second)
            .map((entry) => entry[4]);
          return both(
            p(
              first[0] +
                " Separately: " +
                second[0] +
                " Pick the two appropriate changes.",
              first[1] +
                " Xét riêng: " +
                second[1] +
                " Chọn hai cách sửa phù hợp.",
            ),
            a,
            b,
            distractors[0]!,
            distractors[1]!,
          );
        }),
      ),
    },
  ],
  match: observations,
  diagnose: corrections,
});

export const sqlQueryReview = () =>
  composeAssessment(
    `${sqlQueryFoundations.id}-review`,
    [sqlQueryPool],
    "SECTION_REVIEW",
  );
